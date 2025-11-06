import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TextInputProps,
  ViewStyle,
  TextStyle,
  StyleSheet,
} from 'react-native';
import { useColor } from '@context/ThemeContext';

export interface AppInputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  variant?: 'outlined' | 'filled' | 'underlined';
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  labelStyle?: TextStyle;
  errorStyle?: TextStyle;
  helperStyle?: TextStyle;
  style?: ViewStyle;
  onValueChange?: (value: string) => void;
  showPasswordToggle?: boolean;
  passwordVisible?: boolean;
  onPasswordToggle?: () => void;
}

export const AppInput: React.FC<AppInputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  variant = 'outlined',
  size = 'medium',
  fullWidth = true,
  containerStyle,
  inputStyle,
  labelStyle,
  errorStyle,
  helperStyle,
  style,
  onValueChange,
  showPasswordToggle = false,
  passwordVisible = false,
  onPasswordToggle,
  secureTextEntry,
  ...props
}) => {
  const { color } = useColor();
  const [isFocused, setIsFocused] = useState(false);

  const getContainerStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      ...(fullWidth && { width: '100%' }),
    };

    return {
      ...baseStyle,
      ...containerStyle,
      ...style,
    };
  };

  const getInputContainerStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: 12,
      borderWidth: 1,
      backgroundColor: color.backgroundColor,
    };

    // Size styles
    const sizeStyles = {
      small: {
        paddingVertical: 2,
        paddingHorizontal: 12,
        minHeight: 36,
      },
      medium: {
        paddingVertical: 4,
        paddingHorizontal: 16,
        minHeight: 48,
      },
      large: {
        paddingVertical: 8,
        paddingHorizontal: 20,
        minHeight: 56,
      },
    };

    // Variant styles
    const variantStyles = {
      outlined: {
        borderColor: error 
          ? color.errorColor 
          : isFocused 
            ? color.primaryColor 
            : color.secondaryColor,
        backgroundColor: color.backgroundColor,
      },
      filled: {
        borderColor: 'transparent',
        backgroundColor: error 
          ? color.errorColor + '20' 
          : isFocused 
            ? color.primaryColor + '10' 
            : color.secondaryColor + '20',
      },
      underlined: {
        borderWidth: 0,
        borderBottomWidth: 2,
        borderColor: error 
          ? color.errorColor 
          : isFocused 
            ? color.primaryColor 
            : color.secondaryColor,
        borderRadius: 0,
        backgroundColor: 'transparent',
      },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
    };
  };

  const getInputStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      flex: 1,
      color: color.textColor,
    };

    // Size text styles
    const sizeTextStyles = {
      small: {
        fontSize: 16,
      },
      medium: {
        fontSize: 18,
      },
      large: {
        fontSize: 20,
      },
    };

    return {
      ...baseStyle,
      ...sizeTextStyles[size],
      ...inputStyle,
    };
  };

  const getLabelStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontSize: 14,
      color: error ? color.errorColor : color.textColor,
      marginBottom: 8,
    };

    return {
      ...baseStyle,
      ...labelStyle,
    };
  };

  const getErrorStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontSize: 12,
      color: color.errorColor,
      marginTop: 4,
      marginLeft: 4,
    };

    return {
      ...baseStyle,
      ...errorStyle,
    };
  };

  const getHelperStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontSize: 12,
      color: color.secondaryColor,
      marginTop: 4,
      marginLeft: 4,
    };

    return {
      ...baseStyle,
      ...helperStyle,
    };
  };

  const handleFocus = (e: any) => {
    setIsFocused(true);
    props.onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    props.onBlur?.(e);
  };

  const handleChangeText = (text: string) => {
    onValueChange?.(text);
    props.onChangeText?.(text);
  };

  const finalSecureTextEntry = showPasswordToggle ? !passwordVisible : secureTextEntry;

  return (
    <View style={getContainerStyle()}>
      {label && <Text style={getLabelStyle()}>{label}</Text>}
      
      <View style={getInputContainerStyle()}>
        {leftIcon && (
          <View style={styles.iconContainer}>
            {leftIcon}
          </View>
        )}
        
        <TextInput
          style={getInputStyle()}
          placeholderTextColor={color.secondaryColor}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChangeText={handleChangeText}
          secureTextEntry={finalSecureTextEntry}
          {...props}
        />
        
        {rightIcon && (
          <View style={[styles.iconContainer, styles.rightIconContainer]}>
            {rightIcon}
          </View>
        )}
      </View>
      
      {error && <Text style={getErrorStyle()}>{error}</Text>}
      {helperText && !error && <Text style={getHelperStyle()}>{helperText}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    marginRight: 12,
  },
  rightIconContainer: {
    marginRight: 0,
    marginLeft: 12,
  },
});

export default AppInput; 