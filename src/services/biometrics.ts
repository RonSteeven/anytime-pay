import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { STORAGE_KEYS } from '../config';

export type BiometricType = 'Face ID' | 'Touch ID' | 'Biometrics' | 'None';

/**
 * Check if the device has biometric hardware
 */
export const hasHardwareAsync = async (): Promise<boolean> => {
  try {
    return await LocalAuthentication.hasHardwareAsync();
  } catch (error) {
    console.error('❌ [BIOMETRICS] Failed to check hardware:', error);
    return false;
  }
};

/**
 * Check if biometrics are enrolled on the device
 */
export const isEnrolledAsync = async (): Promise<boolean> => {
  try {
    return await LocalAuthentication.isEnrolledAsync();
  } catch (error) {
    console.error('❌ [BIOMETRICS] Failed to check enrollment:', error);
    return false;
  }
};

/**
 * Get the available biometric types on the device
 */
export const getBiometricType = async (): Promise<BiometricType> => {
  try {
    const hasHardware = await hasHardwareAsync();
    if (!hasHardware) return 'None';

    const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();
    
    if (Platform.OS === 'ios') {
      if (supportedTypes.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
        return 'Face ID';
      }
      if (supportedTypes.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
        return 'Touch ID';
      }
    }
    
    // Android or fallback
    if (supportedTypes.length > 0) {
      return 'Biometrics';
    }
    
    return 'None';
  } catch (error) {
    console.error('❌ [BIOMETRICS] Failed to get biometric type:', error);
    return 'None';
  }
};

/**
 * Authenticate using biometrics
 */
export const authenticateAsync = async (
  promptMessage?: string
): Promise<{ success: boolean; error?: string }> => {
  try {
    const hasHardware = await hasHardwareAsync();
    if (!hasHardware) {
      return { success: false, error: 'No biometric hardware available' };
    }

    const isEnrolled = await isEnrolledAsync();
    if (!isEnrolled) {
      return { success: false, error: 'No biometrics enrolled on device' };
    }

    const biometricType = await getBiometricType();
    const defaultPrompt = Platform.OS === 'ios' 
      ? `Use ${biometricType} to sign in` 
      : 'Use biometrics to sign in';

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: promptMessage ?? defaultPrompt,
      cancelLabel: 'Cancel',
      disableDeviceFallback: false,
      fallbackLabel: 'Use Passcode',
    });

    if (result.success) {
      console.log('✅ [BIOMETRICS] Authentication successful');
      return { success: true };
    } else {
      console.log('❌ [BIOMETRICS] Authentication failed:', result.error);
      return { success: false, error: result.error };
    }
  } catch (error) {
    console.error('❌ [BIOMETRICS] Authentication error:', error);
    return { success: false, error: 'Authentication failed' };
  }
};

/**
 * Check if biometrics are enabled in the app
 */
export const isBiometricsEnabled = async (): Promise<boolean> => {
  try {
    const enabled = await SecureStore.getItemAsync(STORAGE_KEYS.BIOMETRICS_ENABLED);
    return enabled === 'true';
  } catch (error) {
    console.error('❌ [BIOMETRICS] Failed to check if enabled:', error);
    return false;
  }
};

/**
 * Enable biometrics for the app
 */
export const enableBiometrics = async (): Promise<boolean> => {
  try {
    // First authenticate to confirm the user
    const authResult = await authenticateAsync('Confirm your identity to enable biometrics');
    
    if (!authResult.success) {
      return false;
    }

    // Store the preference
    await SecureStore.setItemAsync(STORAGE_KEYS.BIOMETRICS_ENABLED, 'true');
    console.log('✅ [BIOMETRICS] Biometrics enabled');
    return true;
  } catch (error) {
    console.error('❌ [BIOMETRICS] Failed to enable biometrics:', error);
    return false;
  }
};

/**
 * Disable biometrics for the app
 */
export const disableBiometrics = async (): Promise<void> => {
  try {
    await SecureStore.deleteItemAsync(STORAGE_KEYS.BIOMETRICS_ENABLED);
    console.log('✅ [BIOMETRICS] Biometrics disabled');
  } catch (error) {
    console.error('❌ [BIOMETRICS] Failed to disable biometrics:', error);
  }
};

