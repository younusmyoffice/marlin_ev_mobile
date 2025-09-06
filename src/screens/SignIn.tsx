import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation/AppNavigator';
import { colors, spacing, typography } from '@/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'SignIn'>;

function onlyDigits(input: string) { return input.replace(/\D+/g, ''); }

export default function SignIn({ navigation }: Props) {
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [serverOtp, setServerOtp] = useState<string>('');
  const [otp, setOtp] = useState('');
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);

  const phoneDigits = useMemo(() => onlyDigits(phone), [phone]);
  const phoneValid = phoneDigits.length >= 8 && phoneDigits.length <= 15;
  const otpValid = otp.length === 6 && /^\d{6}$/.test(otp);

  const sendOtp = async () => {
    if (!phoneValid) return;
    try {
      setSending(true);
      // Simulate API call and OTP send
      const generated = String(Math.floor(100000 + Math.random() * 900000));
      setServerOtp(generated);
      setStep('otp');
      // For development preview. Remove in production
      Alert.alert('OTP sent (dev)', generated);
    } finally {
      setSending(false);
    }
  };

  const verifyOtp = async () => {
    if (!otpValid) return;
    try {
      setVerifying(true);
      // Simulate verification
      if (otp === serverOtp) {
        navigation.replace('Main');
      } else {
        Alert.alert('Invalid OTP', 'Please try again.');
      }
    } finally {
      setVerifying(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to EV</Text>

      {step === 'phone' ? (
        <>
          <Text style={styles.label}>Mobile Number</Text>
          <TextInput
            placeholder="Enter mobile number"
            placeholderTextColor={colors.subtext}
            keyboardType="phone-pad"
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
          />
          <Pressable
            style={[styles.button, !phoneValid && styles.buttonDisabled]}
            onPress={sendOtp}
            disabled={!phoneValid || sending}
          >
            <Text style={styles.buttonText}>{sending ? 'Sending…' : 'Send OTP'}</Text>
          </Pressable>
        </>
      ) : (
        <>
          <Text style={styles.label}>Enter OTP</Text>
          <TextInput
            placeholder="6-digit code"
            placeholderTextColor={colors.subtext}
            keyboardType="number-pad"
            style={styles.input}
            value={otp}
            onChangeText={(v) => setOtp(onlyDigits(v).slice(0, 6))}
            maxLength={6}
          />
          <Pressable
            style={[styles.button, !otpValid && styles.buttonDisabled]}
            onPress={verifyOtp}
            disabled={!otpValid || verifying}
          >
            <Text style={styles.buttonText}>{verifying ? 'Verifying…' : 'Verify & Continue'}</Text>
          </Pressable>
          <Pressable style={[styles.button, styles.secondary]} onPress={sendOtp} disabled={sending}>
            <Text style={styles.secondaryText}>{sending ? 'Resending…' : 'Resend OTP'}</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.xl, justifyContent: 'center' },
  title: { color: colors.text, ...typography.title, textAlign: 'center', marginBottom: spacing.xl },
  label: { color: colors.subtext, marginBottom: spacing.sm },
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    color: colors.text,
    marginBottom: spacing.lg
  },
  button: { backgroundColor: colors.primary, borderRadius: 10, padding: spacing.md, marginTop: spacing.sm },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: colors.primaryText, textAlign: 'center', fontWeight: '700' },
  secondary: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.border },
  secondaryText: { color: colors.text, textAlign: 'center', fontWeight: '600' }
});
