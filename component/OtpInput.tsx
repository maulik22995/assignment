import React, { useRef, useCallback, useEffect } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Platform,
} from 'react-native';
import { useColor } from '@context/ThemeContext';
import { Palette } from '@theme/color';

export interface OtpInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
  autoFocus?: boolean;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  disabled?: boolean;
}

export const OtpInput: React.FC<OtpInputProps> = ({
  length = 6,
  value,
  onChange,
  error = false,
  autoFocus = false,
  containerStyle,
  inputStyle,
  disabled = false,
}) => {
  const { color } = useColor();
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const isPastingRef = useRef(false);
  const previousValuesRef = useRef<string[]>([]);

  // Initialize refs array
  useEffect(() => {
    inputRefs.current = inputRefs.current.slice(0, length);
  }, [length]);

  // Auto-focus first input on mount if enabled
  useEffect(() => {
    if (autoFocus && inputRefs.current[0]) {
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    }
  }, [autoFocus]);

  // Convert value string to array
  const otpArray = value.split('').slice(0, length);
  while (otpArray.length < length) {
    otpArray.push('');
  }

  // Update previous values ref
  useEffect(() => {
    previousValuesRef.current = [...otpArray];
  }, [value, length]);

  const getBorderColor = (index: number, digit: string): string => {
    if (error) return color.errorColor;
    if (digit) return color.primaryColor;
    return color.secondaryColor;
  };

  const handleChangeText = useCallback(
    (index: number, text: string) => {
      // Handle paste - if text length > 1, it's likely a paste
      if (text.length > 1) {
        isPastingRef.current = true;
        
        // Extract only digits from pasted text
        const digits = text.replace(/\D/g, '').slice(0, length);
        
        if (digits.length === 0) {
          isPastingRef.current = false;
          return; // No valid digits in paste
        }
        
        // Find the first empty box to start filling from
        const startIndex = otpArray.findIndex((digit) => digit === '');
        const fillStartIndex = startIndex !== -1 ? startIndex : index;
        
        // Create new OTP array
        const newOtp = [...otpArray];
        
        // Fill from the start index with pasted digits
        digits.split('').forEach((digit, i) => {
          const targetIndex = fillStartIndex + i;
          if (targetIndex < length && /^\d$/.test(digit)) {
            newOtp[targetIndex] = digit;
          }
        });
        
        const newValue = newOtp.join('');
        onChange(newValue);
        
        // Focus on the next empty input or the last input
        const nextEmptyIndex = newOtp.findIndex((digit) => digit === '');
        const targetIndex = nextEmptyIndex !== -1 ? nextEmptyIndex : length - 1;
        
        setTimeout(() => {
          inputRefs.current[targetIndex]?.focus();
          isPastingRef.current = false;
        }, 50);
        return;
      }

      // Handle deletion (backspace) - when text becomes empty
      if (text === '') {
        const wasFilled = otpArray[index] !== '';
        const previousValue = previousValuesRef.current[index] || '';
        
        if (wasFilled) {
          // Clear current box and stay on it
          const newOtp = [...otpArray];
          newOtp[index] = '';
          onChange(newOtp.join(''));
        } else if (previousValue === '' && index > 0) {
          // Current box was already empty - move to previous box
          // This handles the case when backspace is pressed on an empty box
          inputRefs.current[index]?.blur();
          setTimeout(() => {
            inputRefs.current[index - 1]?.focus();
          }, 50);
        }
        return;
      }

      // Handle single character input
      // Only allow digits
      if (!/^\d$/.test(text)) {
        // Reset to current value if invalid - sync immediately
        const currentValue = otpArray[index];
        inputRefs.current[index]?.setNativeProps({ text: currentValue });
        return;
      }

      // Take only first character to prevent multiple chars from showing
      const singleChar = text.slice(0, 1);
      
      // If the character is the same as what's already there, don't update
      if (singleChar === otpArray[index]) {
        // But still sync the input in case multiple chars got through
        if (text.length > 1) {
          inputRefs.current[index]?.setNativeProps({ text: singleChar });
        }
        return;
      }
      
      const newOtp = [...otpArray];
      newOtp[index] = singleChar;
      const newValue = newOtp.join('');
      
      // Immediately sync the input to prevent jerking if multiple chars got through
      if (text.length > 1) {
        inputRefs.current[index]?.setNativeProps({ text: singleChar });
      }
      
      onChange(newValue);

      // Auto-focus next input when entering a digit
      if (singleChar && index < length - 1) {
        setTimeout(() => {
          inputRefs.current[index + 1]?.focus();
        }, 50);
      }
    },
    [otpArray, length, onChange]
  );

  const handleKeyPress = useCallback(
    (index: number, key: string) => {
      if (key === 'Backspace' || key === 'Back') {
        // This is a fallback for when onChangeText doesn't fire
        // Check if current box is empty (use both current and previous to be safe)
        const isEmpty = !otpArray[index] && !previousValuesRef.current[index];
        if (isEmpty && index > 0) {
          // Move to previous box (like forward navigation)
          // Blur current first, then focus previous
          inputRefs.current[index]?.blur();
          setTimeout(() => {
            inputRefs.current[index - 1]?.focus();
          }, 50);
        }
        // If current box has value, onChangeText will handle clearing it
      }
    },
    [otpArray]
  );

  const styles = otpInputStyles(color);

  return (
    <View style={[styles.container, containerStyle]}>
      {otpArray.map((digit, index) => (
        <TextInput
          key={index}
          ref={(ref) => {
            inputRefs.current[index] = ref;
          }}
          style={[
            styles.input,
            { borderColor: getBorderColor(index, digit) },
            inputStyle,
          ]}
          value={digit}
          onChangeText={(text) => handleChangeText(index, text)}
          onKeyPress={({ nativeEvent }) =>
            handleKeyPress(index, nativeEvent.key)
          }
          keyboardType="number-pad"
          selectTextOnFocus
          editable={!disabled}
          textContentType={index === 0 && Platform.OS === 'ios' ? 'oneTimeCode' : 'none'}
          accessibilityLabel={`OTP digit ${index + 1}`}
          accessibilityHint="Enter one digit of your OTP"
        />
      ))}
    </View>
  );
};

const otpInputStyles = (color: Palette) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    input: {
      width: 50,
      height: 60,
      borderWidth: 2,
      borderRadius: 12,
      textAlign: 'center',
      fontSize: 24,
      fontWeight: '600',
      backgroundColor: color.backgroundColor,
      color: color.textColor,
    },
  });

