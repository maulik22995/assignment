import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'expo-router';
import { Alert, Platform } from 'react-native';
import { verifyOtp, sendOtp } from '@utils/mock';
import { normalizePhone } from '@utils/validation';
import { useAuth } from '@context/AuthContext';
import { useOtpVerify, getHash } from 'react-native-otp-verify';

export interface UseOtpReturn {
  otp: string;
  error: string;
  loading: boolean;
  resendLoading: boolean;
  timer: number;
  canResend: boolean;
  handleOtpChange: (value: string) => void;
  handleVerify: () => Promise<void>;
  handleResend: () => Promise<void>;
}

/**
 * Custom hook for managing OTP input and verification
 */
export const useOtp = (identifier: string): UseOtpReturn => {
  const router = useRouter();
  const { login } = useAuth();
  
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [consentShown, setConsentShown] = useState(false);

  // Redirect if no identifier
  useEffect(() => {
    if (!identifier) {
      router.replace('/(auth)/login');
    }
  }, [identifier, router]);

  // Timer countdown
  useEffect(() => {
    if (timer > 0 && !canResend) {
      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer, canResend]);

  /**
   * Determine if identifier is email or phone
   * Check if all characters (after removing formatting) are digits
   */
  const isEmailIdentifier = useCallback((value: string): boolean => {
    const trimmedValue = value.trim();
    // Remove common phone formatting characters to check if all remaining are digits
    const cleanedValue = trimmedValue.replace(/[\s\-\(\)\+]/g, '');
    const isAllDigits = /^\d+$/.test(cleanedValue);
    return !isAllDigits;
  }, []);

  // Auto-detect OTP from SMS (only for phone numbers on Android)
  const isPhoneNumber = !isEmailIdentifier(identifier);
  const { otp: detectedOtp, message } = useOtpVerify({
    numberOfDigits: 6,
  });

  // Auto-fill OTP when detected from SMS (only if OTP boxes are empty or partially filled)
  useEffect(() => {
    if (
      isPhoneNumber &&
      detectedOtp &&
      detectedOtp.length === 6 &&
      /^\d{6}$/.test(detectedOtp)
      && !consentShown
    ) {
        setConsentShown(true);
        Alert.alert(
            '📩 Verify Your Phone Number',
            'To automatically fill in your OTP, we\'ll request access to read the one-time password message sent to your phone.\n\nYou\'ll see a system prompt — please tap "Allow" to let us read only that message.\n\nWe won\'t access or read any of your other SMS messages.',
            [
              {
                text: 'Cancel',
                style: 'cancel',
                onPress: () => {
                  // User cancelled, do nothing
                },
              },
              {
                text: 'Continue',
                onPress: () => {
                    // Only auto-fill if OTP is empty or partially filled (not fully entered manually)
                    if (otp.length < 6 || otp === '') {
                      setOtp(detectedOtp);
                      setError('');
                    }
                },
              },
            ],
            { cancelable: true }
          );
    }
  }, [detectedOtp, isPhoneNumber, otp]);

  // Get hash for Android OTP verification (one-time setup)
  useEffect(() => {
    if (isPhoneNumber && Platform.OS === 'android') {
      getHash()
        .then((hash) => {
          console.log('[OTP] Hash received:', hash);
        })
        .catch((error) => {
          console.log('[OTP] Hash error:', error);
        });
    }
  }, [isPhoneNumber]);

  const handleOtpChange = useCallback((value: string) => {
    // Only allow digits and limit to 6 characters
    const digitsOnly = value.replace(/\D/g, '').slice(0, 6);
    setOtp(digitsOnly);
    setError('');
  }, []);

  const handleVerify = useCallback(async () => {
    if (!identifier) {
      router.replace('/(auth)/login');
      return;
    }

    if (otp.length !== 6) {
      setError('Please enter the complete 6-digit OTP');
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      setError('OTP must contain only digits');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await verifyOtp(otp, identifier);
      
      // Generate token and create user
      const token = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const isEmail = isEmailIdentifier(identifier);
      const user = {
        id: `user_${Date.now()}`,
        email: isEmail ? identifier : undefined,
        phone: !isEmail ? normalizePhone(identifier) : undefined,
        provider: 'otp' as const,
      };

      await login(user, token);
      router.replace('/(home)');
    } catch (err: any) {
      setError(err.message || 'Invalid OTP. Please try again.');
      // Clear OTP on error
      setOtp('');
    } finally {
      setLoading(false);
    }
  }, [otp, identifier, login, router, isEmailIdentifier]);

  const handleResend = useCallback(async () => {
    if (!identifier) {
      router.replace('/(auth)/login');
      return;
    }

    if (!canResend || resendLoading) return;

    setResendLoading(true);
    setError('');

    try {
      await sendOtp(identifier);
      setCanResend(false);
      setTimer(60);
      Alert.alert('Success', 'OTP has been resent to your email/phone');
      setOtp('');
    } catch (err: any) {
      setError(err.message || 'Failed to resend OTP. Please try again.');
    } finally {
      setResendLoading(false);
    }
  }, [identifier, canResend, resendLoading, router]);

  return {
    otp,
    error,
    loading,
    resendLoading,
    timer,
    canResend,
    handleOtpChange,
    handleVerify,
    handleResend,
  };
};

