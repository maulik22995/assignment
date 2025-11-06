import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { AppButton } from '@components/AppButton';
import { OtpInput } from '@components/OtpInput';
import { useColor } from '@context/ThemeContext';
import { useOtp } from '@hooks/useOtp';
import { Palette } from '@theme/color';

export default function OtpInputScreen() {
  const params = useLocalSearchParams<{ identifier: string }>();
  const { color } = useColor();
  const styles = otpInputStyles(color);
  const identifier = params.identifier || '';

  const {
    otp,
    error,
    loading,
    resendLoading,
    timer,
    canResend,
    handleOtpChange,
    handleVerify,
    handleResend,
  } = useOtp(identifier);

  if (!identifier) {
    return null;
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>
        <Text style={styles.title}>
          Enter OTP
        </Text>
        <Text style={styles.subtitle}>
          We've sent a 6-digit code to{'\n'}
          <Text style={styles.identifierText}>{identifier}</Text>
        </Text>

        <OtpInput
          value={otp}
          onChange={handleOtpChange}
          error={!!error}
          autoFocus
          length={6}
          containerStyle={styles.otpContainer}
        />

        {error ? (
          <Text style={styles.errorText}>
            {error}
          </Text>
        ) : null}

        <AppButton
          title="Verify OTP"
          onPress={handleVerify}
          loading={loading}
          disabled={loading || otp.length !== 6}
          fullWidth
          style={styles.verifyButton}
          accessibilityLabel="Verify OTP"
          accessibilityHint="Click to verify the entered OTP"
        />

        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>
            Didn't receive the code?{' '}
          </Text>
          {canResend ? (
            <Text
              style={styles.resendLink}
              onPress={handleResend}
              accessibilityRole="button"
              accessibilityLabel="Resend OTP"
              accessibilityHint="Click to resend OTP"
            >
              Resend
            </Text>
          ) : (
            <Text style={styles.resendText}>
              Resend in {timer}s
            </Text>
          )}
        </View>

        {resendLoading && (
          <Text style={styles.resendText}>
            Resending...
          </Text>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const otpInputStyles = (color: Palette) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.backgroundColor,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: color.textColor,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
    color: color.secondaryColor,
  },
  otpContainer: {
    marginBottom: 24,
  },
  identifierText: {
    fontWeight: '600',
  },
  errorText: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 16,
    color: color.errorColor,
  },
  verifyButton: {
    marginBottom: 24,
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  resendText: {
    fontSize: 14,
    color: color.secondaryColor,
  },
  resendLink: {
    fontSize: 14,
    fontWeight: '600',
    color: color.primaryColor,
  },
});

