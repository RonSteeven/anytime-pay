import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';

type ButtonVariant = 'contained' | 'outlined' | 'text' | 'link';

interface ButtonProps {
  variant?: ButtonVariant;
  disabled?: boolean;
  title: string;
  loading?: boolean;
  onPress: () => void;
  style?: ViewStyle;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'contained',
  disabled = false,
  title,
  loading = false,
  style,
  onPress,
  accessibilityLabel,
  accessibilityHint,
}) => {
  const isDisabled = disabled || loading;

  const getButtonStyle = (): ViewStyle[] => {
    const baseStyles: ViewStyle[] = [styles.button, style ?? {}];

    switch (variant) {
      case 'contained':
        baseStyles.push(styles.contained);
        if (isDisabled) {
          baseStyles.push(styles.containedDisabled);
        }
        break;
      case 'outlined':
        baseStyles.push(styles.outlined);
        if (isDisabled) {
          baseStyles.push(styles.outlinedDisabled);
        }
        break;
      case 'text':
        baseStyles.push(styles.text);
        if (isDisabled) {
          baseStyles.push(styles.textDisabled);
        }
        break;
      case 'link':
        baseStyles.push(styles.link);
        if (isDisabled) {
          baseStyles.push(styles.linkDisabled);
        }
        break;
    }

    return baseStyles;
  };

  const getTextStyle = (): TextStyle[] => {
    const baseStyles: TextStyle[] = [styles.buttonText];

    switch (variant) {
      case 'contained':
        baseStyles.push(styles.containedText);
        break;
      case 'outlined':
        baseStyles.push(styles.outlinedText);
        break;
      case 'text':
        baseStyles.push(styles.textText);
        break;
      case 'link':
        baseStyles.push(styles.linkText);
        break;
    }

    if (isDisabled) {
      baseStyles.push(styles.disabledText);
    }

    return baseStyles;
  };

  const getLoaderColor = (): string => {
    return variant === 'contained' ? '#FFFFFF' : '#1A1A1A';
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
    >
      {loading ? (
        <ActivityIndicator color={getLoaderColor()} size="small" accessibilityLabel="Loading" />
      ) : (
        <Text style={getTextStyle()}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  // Contained variant
  contained: {
    backgroundColor: '#1A1A1A',
  },
  containedDisabled: {
    backgroundColor: '#B9BBC6',
    borderWidth: 1,
    borderColor: '#B9BBC6',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -1 },
    shadowOpacity: 0.25,
    shadowRadius: 6.8,
    elevation: 3,
  },
  containedText: {
    color: '#FFFFFF',
  },
  // Outlined variant
  outlined: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#1A1A1A',
  },
  outlinedDisabled: {
    backgroundColor: '#B9BBC6',
    borderColor: '#B9BBC6',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -1 },
    shadowOpacity: 0.25,
    shadowRadius: 6.8,
    elevation: 3,
  },
  outlinedText: {
    color: '#1A1A1A',
  },
  // Text variant
  text: {
    backgroundColor: 'transparent',
  },
  textDisabled: {
    backgroundColor: '#B9BBC6',
    borderWidth: 1,
    borderColor: '#B9BBC6',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -1 },
    shadowOpacity: 0.25,
    shadowRadius: 6.8,
    elevation: 3,
  },
  textText: {
    color: '#1A1A1A',
  },
  // Link variant
  link: {
    backgroundColor: 'transparent',
  },
  linkDisabled: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -1 },
    shadowOpacity: 0.25,
    shadowRadius: 6.8,
    elevation: 3,
  },
  linkText: {
    color: '#1A1A1A',
    textDecorationLine: 'underline',
  },
  // Disabled text
  disabledText: {
    color: '#8B8D98',
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
    backgroundColor: 'transparent',
  },
});

export default Button;

