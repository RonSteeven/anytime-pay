import React, { useState, useEffect } from 'react';
import { Alert, ActivityIndicator, View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { initiateLogin } from '../services/auth';
import { useAuthStore } from '../store';
import Button from './Button';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

type ButtonVariant = 'contained' | 'outlined' | 'text' | 'link';

interface LoginButtonProps {
  title?: string;
  variant?: ButtonVariant;
  showLoading?: boolean;
}

export const LoginButton: React.FC<LoginButtonProps> = ({
  title = 'Sign in',
  variant = 'contained',
  showLoading = true
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const { isAuthenticated } = useAuthStore();
  const navigation = useNavigation<NavigationProp>();

  // Navigate to Home when authentication succeeds
  useEffect(() => {
    if (isAuthenticated) {
      console.log('✅ [LOGIN_BUTTON] User authenticated, navigating to Home');
      navigation.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      });
    }
  }, [isAuthenticated, navigation]);

  const handleLogin = async () => {
    if (isLoading) return;

    setIsLoading(true);
    try {
      await initiateLogin();
      // Navigation will happen automatically via deep link callback
    } catch (error) {
      console.error('❌ [LOGIN_BUTTON] Login error:', error);
      Alert.alert(
        'Login Failed',
        'Unable to start the login process. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Button
        title={title}
        onPress={handleLogin}
        disabled={isLoading}
        variant={variant}
        accessibilityLabel={title}
        accessibilityHint="Opens the login page to sign in to your account"
      />

      {/* Loading Indicator */}
      {showLoading && isLoading && (
        <View
          style={styles.loadingContainer}
          accessible={true}
          accessibilityRole="progressbar"
          accessibilityLabel="Opening login"
        >
          <ActivityIndicator size="small" color="#85BF3F" accessibilityLabel="Loading" />
          <Text style={styles.loadingText}>Opening login...</Text>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  loadingText: {
    marginLeft: 8,
    color: '#666666',
    fontSize: 14,
  },
});

