import React from 'react';
import { scanAndConnectBattery, readBatteryLevel, subscribeBatteryLevel, disconnect, connectAndSubscribeBmsText } from '@/services/bleBattery';
import type { BmsSample } from '@/services/bmsParser';

export function useBleBattery() {
  const [level, setLevel] = React.useState<number | null>(null);
  const [status, setStatus] = React.useState<'idle' | 'scanning' | 'connected' | 'error'>('idle');
  const [error, setError] = React.useState<string | null>(null);

  const connect = React.useCallback(async () => {
    try {
      setStatus('scanning');
      setError(null);
      // Try text-stream BMS first (NUS). If not found, fall back to GATT Battery Service.
      let unsub: (() => void) | undefined;
      const devText = await connectAndSubscribeBmsText((s: BmsSample) => {
        if (typeof s.State_Of_Charge === 'number') setLevel(Math.max(0, Math.min(100, s.State_Of_Charge)));
      }).catch(() => null);
      if (devText) {
        setStatus('connected');
        // monitor handler already updates level
        return unsub;
      }
      const dev = await scanAndConnectBattery(8000);
      if (dev) {
        setStatus('connected');
        const val = await readBatteryLevel(dev);
        if (val != null) setLevel(val);
        const sub = subscribeBatteryLevel((v) => setLevel(v), dev);
        unsub = () => sub.remove();
        return unsub;
      }
      setStatus('error');
      setError('No battery found');
    } catch (e: any) {
      setStatus('error');
      setError(e?.message || 'BLE error');
    }
  }, []);

  React.useEffect(() => {
    return () => {
      disconnect();
    };
  }, []);

  return { level, status, error, connect } as const;
}
