import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  TouchableOpacityProps,
  View,
} from 'react-native';
import { useColor } from '@context/ThemeContext';

export interface AppButtonProps extends Omit<TouchableOpacityProps, 'style'> {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  customStyle?: ViewStyle;
  textStyle?: TextStyle;
  disabledStyle?: ViewStyle;
  disabledTextStyle?: TextStyle;
  style?: ViewStyle;
}

export const AppButton: React.FC<AppButtonProps> = ({
  title,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  customStyle,
  textStyle,
  disabledStyle,
  disabledTextStyle,
  style,
  ...props
}) => {
  const { color } = useColor();

  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      ...(fullWidth && { width: '100%' }),
    };

    // Size styles
    const sizeStyles = {
      small: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        minHeight: 36,
      },
      medium: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        minHeight: 48,
      },
      large: {
        paddingVertical: 16,
        paddingHorizontal: 32,
        minHeight: 56,
      },
    };

    // Variant styles
    const variantStyles = {
      primary: {
        backgroundColor: disabled ? color.secondaryColor : color.primaryColor,
        borderWidth: 0,
      },
      secondary: {
        backgroundColor: disabled ? color.secondaryColor : color.backgroundColor,
        borderWidth: 1,
        borderColor: color.secondaryColor,
      },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: disabled ? color.secondaryColor : color.primaryColor,
      },
      ghost: {
        backgroundColor: 'transparent',
        borderWidth: 0,
      },
      danger: {
        backgroundColor: disabled ? color.secondaryColor : '#FF4444',
        borderWidth: 0,
      },
    };

    const buttonStyle = {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
      ...customStyle,
      ...(style as ViewStyle),
    };

    // Apply disabled styles if provided and button is disabled
    if (disabled && disabledStyle) {
      return {
        ...buttonStyle,
        ...disabledStyle,
      };
    }

    return buttonStyle;
  };

  const getTextStyle = (): TextStyle => {
    const baseTextStyle: TextStyle = {
      textAlign: 'center',
    };

    // Size text styles
    const sizeTextStyles = {
      small: {
        fontSize: 14,
      },
      medium: {
        fontSize: 16,
      },
      large: {
        fontSize: 18,
      },
    };

    // Variant text styles
    const variantTextStyles = {
      primary: {
        color: color.btnTextColor,
      },
      secondary: {
        color: disabled ? color.secondaryColor : color.textColor,
      },
      outline: {
        color: disabled ? color.secondaryColor : color.primaryColor,
      },
      ghost: {
        color: disabled ? color.secondaryColor : color.primaryColor,
      },
      danger: {
        color: '#FFFFFF',
      },
    };

    const textStyleObj = {
      ...baseTextStyle,
      ...sizeTextStyles[size],
      ...variantTextStyles[variant],
      ...textStyle,
    };

    // Apply disabled text styles if provided and button is disabled
    if (disabled && disabledTextStyle) {
      return {
        ...textStyleObj,
        ...disabledTextStyle,
      };
    }

    return textStyleObj;
  };

  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      disabled={isDisabled}
      activeOpacity={isDisabled ? 1 : 0.7}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' || variant === 'danger' ? '#FFFFFF' : color.primaryColor}
          size="small"
        />
      ) : (
        <>
          {leftIcon && <View style={{ marginRight: 8 }}>{leftIcon}</View>}
          <Text style={getTextStyle()}>{title}</Text>
          {rightIcon && <>{rightIcon}</>}
        </>
      )}
    </TouchableOpacity>
  );
};

export default AppButton; 