import { useState, useCallback } from 'react';
import { useRouter } from 'expo-router';
import { Alert } from 'react-native';
import { isValidEmail, isValidPhone, isEmail } from '@utils/validation';
import { sendOtp } from '@utils/mock';
import { initiateGoogleAuth } from '@utils/oauth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { useAuth } from '@context/AuthContext';

export interface UseLoginReturn {
  identifier: string;
  error: string;
  loading: boolean;
  googleLoading: boolean;
  handleIdentifierChange: (value: string) => void;
  handleOtpLogin: () => Promise<void>;
  handleGoogleLogin: () => Promise<void>;
  clearError: () => void;
}

/**
 * Custom hook for managing login functionality
 * Handles both OTP-based login and Google OAuth login
 */
export const useLogin = (): UseLoginReturn => {
  const router = useRouter();
  const { login } = useAuth();
  
  const [identifier, setIdentifier] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  /**
   * Handle identifier input changes
   * Clears error when user starts typing
   */
  const handleIdentifierChange = useCallback((value: string) => {
    setIdentifier(value);
    setError('');
  }, []);

  /**
   * Clear error message
   */
  const clearError = useCallback(() => {
    setError('');
  }, []);

  /**
   * Validate identifier (email or phone)
   */
  const validateIdentifier = useCallback((value: string): { isValid: boolean; errorMessage?: string } => {
    if (!value.trim()) {
      return {
        isValid: false,
        errorMessage: 'Please enter your email or phone number',
      };
    }

    const trimmedValue = value.trim();
    // Remove common phone formatting characters to check if all remaining are digits
    const cleanedValue = trimmedValue.replace(/[\s\-\(\)\+]/g, '');
    const isAllDigits = /^\d+$/.test(cleanedValue);
    const isEmailInput = !isAllDigits;
    const isValid = isEmailInput
      ? isValidEmail(trimmedValue)
      : isValidPhone(trimmedValue);

    if (!isValid) {
      return {
        isValid: false,
        errorMessage: isEmailInput
          ? 'Please enter a valid email address'
          : 'Please enter a valid phone number',
      };
    }

    return { isValid: true };
  }, []);

  /**
   * Handle OTP-based login flow
   * Validates identifier, sends OTP, and navigates to OTP input screen
   */
  const handleOtpLogin = useCallback(async () => {
    const validation = validateIdentifier(identifier);
    
    if (!validation.isValid) {
      setError(validation.errorMessage || 'Invalid input');
      return;
    }

    const trimmedIdentifier = identifier.trim();
    setLoading(true);
    setError('');

    try {
      await sendOtp(trimmedIdentifier);
      router.push({
        pathname: '/(auth)/otp-input',
        params: { identifier: trimmedIdentifier },
      });
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to send OTP. Please try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [identifier, router, validateIdentifier]);

  /**
   * Handle Google OAuth login flow
   * Initiates Google authentication using @react-native-google-signin/google-signin
   */
  const handleGoogleLogin = useCallback(async () => {
    setGoogleLoading(true);
    setError('');

    try {
      // Initiate Google OAuth flow
      const user = await initiateGoogleAuth();
      
      // Get access token from Google Sign-In
      const tokens = await GoogleSignin.getTokens();
      const token = tokens.accessToken;
      
      // Login user through AuthContext
      await login(user, token);
      
      // Navigate to home screen
      router.replace('/(home)');
    } catch (err: any) {
      // Handle user cancellation gracefully
      if (err.message === 'Google sign-in was cancelled') {
        // User cancelled - don't show error
        return;
      }
      
      const errorMessage = err.message || 'Google sign-in failed. Please try again.';
      Alert.alert('Error', errorMessage);
    } finally {
      setGoogleLoading(false);
    }
  }, [login, router]);

  return {
    identifier,
    error,
    loading,
    googleLoading,
    handleIdentifierChange,
    handleOtpLogin,
    handleGoogleLogin,
    clearError,
  };
};

