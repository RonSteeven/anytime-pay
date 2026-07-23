import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

interface AlertProps {
  variant: AlertVariant;
  message: string;
  style?: ViewStyle;
}

const variantConfig: Record<AlertVariant, { 
  backgroundColor: string; 
  textColor: string; 
  iconColor: string;
  iconName: keyof typeof Ionicons.glyphMap;
}> = {
  info: {
    backgroundColor: '#F3F4F6',
    textColor: '#62636C',
    iconColor: '#62636C',
    iconName: 'information-circle-outline',
  },
  success: {
    backgroundColor: '#ECFDF5',
    textColor: '#065F46',
    iconColor: '#10B981',
    iconName: 'checkmark-circle-outline',
  },
  warning: {
    backgroundColor: '#FFFBEB',
    textColor: '#92400E',
    iconColor: '#F59E0B',
    iconName: 'warning-outline',
  },
  error: {
    backgroundColor: '#FEF2F2',
    textColor: '#991B1B',
    iconColor: '#EF4444',
    iconName: 'alert-circle-outline',
  },
};

const Alert: React.FC<AlertProps> = ({ variant, message, style }) => {
  const config = variantConfig[variant];

  return (
    <View style={[styles.container, { backgroundColor: config.backgroundColor }, style]}>
      <View style={styles.iconContainer}>
        <Ionicons name={config.iconName} size={24} color={config.iconColor} />
      </View>
      <Text style={[styles.text, { color: config.textColor }]}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 12,
  },
  iconContainer: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    flex: 1,
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 15,
  },
});

export default Alert;

