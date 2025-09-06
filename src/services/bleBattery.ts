import { PermissionsAndroid, Platform } from 'react-native';
import { BleManager, Device, Characteristic } from 'react-native-ble-plx';
import { BmsJsonStream, BmsSample } from '@/services/bmsParser';

const BATTERY_SERVICE = '180F'; // GATT Battery Service
const BATTERY_LEVEL_CHAR = '2A19'; // Battery Level

let manager: BleManager | null = null;
let connectedDevice: Device | null = null;
const batteryListeners = new Set<(level: number) => void>();
export function addBatteryListener(cb: (level: number) => void) {
  batteryListeners.add(cb);
  return () => batteryListeners.delete(cb);
}
function notifyBattery(level: number) {
  batteryListeners.forEach((cb) => {
    try { cb(level); } catch {}
  });
}

export function getManager() {
  if (!manager) manager = new BleManager();
  return manager!;
}

export async function ensurePermissions() {
  if (Platform.OS !== 'android') return true;
  const sdk = Platform.constants?.Release ? Number(Platform.constants.Release) : 31;
  try {
    if (sdk >= 12) {
      const scan = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN as any);
      const connect = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT as any);
      const fine = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION as any);
      return scan === 'granted' && connect === 'granted' && fine === 'granted';
    }
    const fine = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION as any);
    return fine === 'granted';
  } catch {
    return false;
  }
}

export async function scanAndConnectBattery(timeoutMs = 10000) {
  const ok = await ensurePermissions();
  if (!ok) throw new Error('Bluetooth permission denied');
  const mgr = getManager();
  return new Promise<Device | null>((resolve, reject) => {
    let best: Device | null = null;
    const sub = mgr.startDeviceScan([BATTERY_SERVICE], { allowDuplicates: false }, (error, device) => {
      if (error) {
        sub.remove();
        reject(error);
        return;
      }
      if (device) {
        if (!best || (device.rssi != null && (best.rssi == null || device.rssi > best.rssi))) {
          best = device;
        }
      }
    });
    setTimeout(async () => {
      sub.remove();
      try {
        if (best) {
          const d = await best.connect();
          connectedDevice = d;
          await d.discoverAllServicesAndCharacteristics();
          resolve(d);
        } else {
          resolve(null);
        }
      } catch (e) {
        reject(e);
      }
    }, timeoutMs);
  });
}

export async function readBatteryLevel(device?: Device): Promise<number | null> {
  try {
    const d = device || connectedDevice;
    if (!d) return null;
    const ch = await d.readCharacteristicForService(BATTERY_SERVICE, BATTERY_LEVEL_CHAR);
    return parseBatteryValue(ch);
  } catch {
    return null;
  }
}

export function subscribeBatteryLevel(onUpdate: (level: number) => void, device?: Device) {
  const d = device || connectedDevice;
  if (!d) return { remove: () => {} };
  return d.monitorCharacteristicForService(BATTERY_SERVICE, BATTERY_LEVEL_CHAR, (error, ch) => {
    if (error || !ch) return;
    const val = parseBatteryValue(ch);
    if (val != null) { onUpdate(val); notifyBattery(val); }
  });
}

export async function disconnect() {
  try {
    if (connectedDevice) {
      await connectedDevice.cancelConnection();
      connectedDevice = null;
    }
  } catch {}
}

function parseBatteryValue(ch: Characteristic): number | null {
  if (!ch.value) return null;
  const raw = Buffer.from(ch.value, 'base64');
  const level = raw[0];
  if (typeof level === 'number') return Math.max(0, Math.min(100, level));
  return null;
}

// -------- Text-stream BMS (e.g., NUS UART) --------
const NUS_SERVICE = '6e400001-b5a3-f393-e0a9-e50e24dcca9e';
const NUS_RX = '6e400003-b5a3-f393-e0a9-e50e24dcca9e'; // Notify from device

export async function connectAndSubscribeBmsText(
  onSample: (sample: BmsSample) => void,
  opts?: { namePrefix?: string; serviceUUID?: string; characteristicUUID?: string; timeoutMs?: number }
) {
  const ok = await ensurePermissions();
  if (!ok) throw new Error('Bluetooth permission denied');
  const mgr = getManager();
  const service = (opts?.serviceUUID || NUS_SERVICE).toLowerCase();
  const charId = (opts?.characteristicUUID || NUS_RX).toLowerCase();
  const namePrefix = opts?.namePrefix || 'FES_MARLIN';
  const timeoutMs = opts?.timeoutMs ?? 12000;

  const stream = new BmsJsonStream();

  return new Promise<Device | null>((resolve, reject) => {
    let best: Device | null = null;
    const sub = mgr.startDeviceScan([service], { allowDuplicates: false }, (error, device) => {
      if (error) {
        sub.remove();
        reject(error);
        return;
      }
      if (device && (device.name?.startsWith(namePrefix) || device.localName?.startsWith(namePrefix))) {
        best = device;
      }
    });

    const finish = async () => {
      sub.remove();
      if (!best) {
        resolve(null);
        return;
      }
      try {
        const d = await best.connect();
        connectedDevice = d;
        await d.discoverAllServicesAndCharacteristics();
        d.monitorCharacteristicForService(service, charId, (error, ch) => {
          if (error || !ch?.value) return;
          try {
            const text = Buffer.from(ch.value!, 'base64').toString('utf8');
            const samples = stream.pushChunk(text);
            samples.forEach((s) => {
              onSample(s);
              if (typeof s.State_Of_Charge === 'number') notifyBattery(Math.max(0, Math.min(100, s.State_Of_Charge)));
            });
          } catch {}
        });
        resolve(d);
      } catch (e) {
        reject(e);
      }
    };

    setTimeout(finish, timeoutMs);
  });
}

export async function connectBmsTextById(deviceId: string, onSample: (sample: BmsSample) => void) {
  const ok = await ensurePermissions();
  if (!ok) throw new Error('Bluetooth permission denied');
  const mgr = getManager();
  const service = NUS_SERVICE;
  const charId = NUS_RX;
  const d = await mgr.connectToDevice(deviceId);
  connectedDevice = d;
  await d.discoverAllServicesAndCharacteristics();
  d.monitorCharacteristicForService(service, charId, (error, ch) => {
    if (error || !ch?.value) return;
    try {
      const text = Buffer.from(ch.value!, 'base64').toString('utf8');
      const stream = new BmsJsonStream();
      const samples = stream.pushChunk(text);
      samples.forEach((s) => {
        onSample(s);
        if (typeof s.State_Of_Charge === 'number') notifyBattery(Math.max(0, Math.min(100, s.State_Of_Charge)));
      });
    } catch {}
  });
  return d;
}
