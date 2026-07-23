import React, { useState, useEffect } from 'react';
import {
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Alert as RNAlert,
  ActivityIndicator,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { StepperLayout } from '../layouts';
import { Alert } from '../components';
import {
  getBiometricType,
  hasHardwareAsync,
  isEnrolledAsync,
  enableBiometrics,
  BiometricType,
} from '../services/biometrics';

type SignUpStep4ScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'SignUpStep4'>;
};

const SignUpStep4Screen: React.FC<SignUpStep4ScreenProps> = ({ navigation }) => {
  const [biometricType, setBiometricType] = useState<BiometricType>('Biometrics');
  const [isAvailable, setIsAvailable] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isCheckingBiometrics, setIsCheckingBiometrics] = useState(true);

  useEffect(() => {
    checkBiometricAvailability();
  }, []);

  const checkBiometricAvailability = async () => {
    setIsCheckingBiometrics(true);
    try {
      const hasHardware = await hasHardwareAsync();
      const isEnrolled = await isEnrolledAsync();
      const type = await getBiometricType();

      setBiometricType(type);
      setIsAvailable(hasHardware && isEnrolled);

      if (!hasHardware) {
        console.log('⚠️ [SIGN_UP] No biometric hardware available');
      } else if (!isEnrolled) {
        console.log('⚠️ [SIGN_UP] No biometrics enrolled on device');
      } else {
        console.log(`✅ [SIGN_UP] Biometrics available: ${type}`);
      }
    } catch (error) {
      console.error('❌ [SIGN_UP] Failed to check biometrics:', error);
      setIsAvailable(false);
    } finally {
      setIsCheckingBiometrics(false);
    }
  };

  const handleEnableBiometrics = async () => {
    if (!isAvailable) {
      RNAlert.alert(
        'Biometrics Not Available',
        Platform.OS === 'ios'
          ? 'Please set up Face ID or Touch ID in your device settings to use this feature.'
          : 'Please set up biometrics in your device settings to use this feature.',
        [{ text: 'OK' }]
      );
      return;
    }

    setIsLoading(true);
    try {
      console.log('🔐 [SIGN_UP] Enabling biometrics...');
      const success = await enableBiometrics();

      if (success) {
        console.log('✅ [SIGN_UP] Biometrics enabled successfully');
        navigation.navigate('SignUpStep5');
      } else {
        console.log('❌ [SIGN_UP] Failed to enable biometrics');
        RNAlert.alert(
          'Authentication Failed',
          'Unable to enable biometrics. Please try again.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('❌ [SIGN_UP] Biometrics error:', error);
      RNAlert.alert(
        'Error',
        'An error occurred while setting up biometrics. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSkip = () => {
    console.log('⏭️ [SIGN_UP] Skipping biometrics setup');
    navigation.navigate('SignUpStep5');
  };

  // Get display text for biometric type
  const getBiometricDisplayName = (): string => {
    if (biometricType === 'None') {
      return Platform.OS === 'ios' ? 'Face ID' : 'Biometrics';
    }
    return biometricType;
  };

  const displayBiometricName = getBiometricDisplayName();

  return (
    <StepperLayout
      currentStep={4}
      totalSteps={5}
      onBack={() => navigation.goBack()}
    >
      {/* Title */}
      <Text style={styles.title} accessibilityRole="header">Instant and Secure Access</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Keep your account safe. Turn on {displayBiometricName} to sign in instantly.
      </Text>

      {/* Alert Box */}
      <Alert
        variant="info"
        message="You'll no longer need your email or password to sign in quickly."
        style={styles.alertContainer}
      />

      {/* Enable Biometrics Button */}
      <TouchableOpacity
        style={[styles.enableButton, isLoading && styles.enableButtonDisabled]}
        onPress={handleEnableBiometrics}
        disabled={isLoading || isCheckingBiometrics}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel={isLoading ? "Loading" : `Enable ${displayBiometricName}`}
        accessibilityHint={`Set up ${displayBiometricName} for faster sign in`}
        accessibilityState={{ disabled: isLoading || isCheckingBiometrics }}
      >
        {isLoading ? (
          <ActivityIndicator color="#FFFFFF" accessibilityLabel="Loading" />
        ) : (
          <Text style={styles.enableButtonText}>Enable {displayBiometricName}</Text>
        )}
      </TouchableOpacity>

      {/* Skip Button */}
      <TouchableOpacity
        style={styles.skipButton}
        onPress={handleSkip}
        disabled={isLoading}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel="Skip for now"
        accessibilityHint="Continue without enabling biometrics"
        accessibilityState={{ disabled: isLoading }}
      >
        <Text style={styles.skipButtonText}>Skip for now</Text>
      </TouchableOpacity>
    </StepperLayout>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '400',
    color: '#000000',
    marginBottom: 20,
    lineHeight: 20,
  },
  alertContainer: {
    marginBottom: 40,
  },
  enableButton: {
    height: 52,
    backgroundColor: '#1A1A1A',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  enableButtonDisabled: {
    backgroundColor: '#B9BBC6',
  },
  enableButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  skipButton: {
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  skipButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000000',
    textDecorationLine: 'underline',
  },
});

export default SignUpStep4Screen;

