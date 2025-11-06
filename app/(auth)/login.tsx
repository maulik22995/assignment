import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { AppButton } from '@components/AppButton';
import { AppInput } from '@components/AppInput';
import { useColor } from '@context/ThemeContext';
import { useLogin } from '@hooks/useLogin';
import { Palette } from '@theme/color';

export default function LoginScreen() {
  const { color } = useColor();
  const styles = loginScreenStyles(color);
  const {
    identifier,
    error,
    loading,
    googleLoading,
    handleIdentifierChange,
    handleOtpLogin,
    handleGoogleLogin,
  } = useLogin();

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          <Text style={styles.title}>
            Welcome
          </Text>
          <Text style={styles.subtitle}>
            Sign in to continue
          </Text>

          <View style={styles.inputContainer}>
            <AppInput
              label="Email or Phone"
              placeholder="Enter your email or phone number"
              value={identifier}
              onValueChange={handleIdentifierChange}
              error={error}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
              accessibilityLabel="Email or Phone Number Input"
              accessibilityHint="Enter your email address or phone number to receive OTP"
            />
          </View>

          <AppButton
            title="Login with Email/Phone & OTP"
            onPress={handleOtpLogin}
            loading={loading}
            disabled={loading || googleLoading}
            fullWidth
            style={styles.button}
            accessibilityLabel="Login with OTP"
            accessibilityHint="Click to receive OTP via email or phone"
          />

          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.divider} />
          </View>

          <AppButton
            title="Continue with Google"
            onPress={handleGoogleLogin}
            loading={googleLoading}
            disabled={loading || googleLoading}
            variant="outline"
            fullWidth
            style={styles.button}
            accessibilityLabel="Continue with Google"
            accessibilityHint="Sign in using your Google account"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const loginScreenStyles = (color: Palette) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.backgroundColor,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  content: {
    width: '100%',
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
    color: color.secondaryColor,
  },
  inputContainer: {
    marginBottom: 24,
  },
  button: {
    marginBottom: 16,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: color.dividerColor,
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
    color: color.secondaryColor,
  },
});

