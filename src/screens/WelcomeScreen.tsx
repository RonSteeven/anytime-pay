import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { GreenLogo, GoogleIcon, AppleIcon } from '../assets/icons';
import { UpperRoundedLayout } from '../layouts';
import { Button, LoginButton } from '../components';
import { initiateLogin } from '../services/auth';

const { width } = Dimensions.get('window');

interface WelcomeScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Welcome'>;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const [isLoading, setIsLoading] = useState(false);
  const logoWidth = width * 0.4;

  const handleGoogleSignIn = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      await initiateLogin();
    } catch (error) {
      console.error('❌ [WELCOME] Google login error:', error);
      Alert.alert('Login Failed', 'Unable to start the login process. Please try again.', [{ text: 'OK' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAppleSignIn = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      await initiateLogin();
    } catch (error) {
      console.error('❌ [WELCOME] Apple login error:', error);
      Alert.alert('Login Failed', 'Unable to start the login process. Please try again.', [{ text: 'OK' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <UpperRoundedLayout>
      {/* Logo Section */}
      <View
        style={styles.logoSection}
        accessible={true}
        accessibilityRole="image"
        accessibilityLabel="Anytime Pay logo"
      >
        <GreenLogo width={logoWidth} height={logoWidth * 89 / 168} />
        <Text style={styles.anytimePayText}>Anytime Pay</Text>
      </View>

      {/* Welcome Text */}
      <View
        style={styles.welcomeSection}
        accessible={true}
        accessibilityRole="text"
        accessibilityLabel="Welcome! Ready to start?"
      >
        <Text style={styles.welcomeTitle} accessibilityRole="header">Welcome!</Text>
        <Text style={styles.welcomeSubtitle}>Ready to start ?</Text>
      </View>

      {/* Sign Up Button */}
      <View style={styles.signUpButtonContainer}>
        <Button variant="contained" onPress={() => navigation.navigate('SignUpStep1')} title="Sign up" />
      </View>

      {/* Divider */}
      <View
        style={styles.dividerContainer}
        accessible={true}
        accessibilityRole="text"
        accessibilityLabel="or sign up with"
      >
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>or sign up with:</Text>
        <View style={styles.dividerLine} />
      </View>

      {/* Social Login Buttons */}
      <View style={styles.socialButtonsContainer} accessible={false}>
        <TouchableOpacity
          style={styles.socialButton}
          onPress={handleGoogleSignIn}
          disabled={isLoading}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Sign up with Google"
          accessibilityState={{ disabled: isLoading }}
        >
          <GoogleIcon size={24} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.socialButton}
          onPress={handleAppleSignIn}
          disabled={isLoading}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Sign up with Apple"
          accessibilityState={{ disabled: isLoading }}
        >
          <AppleIcon size={24} />
        </TouchableOpacity>
      </View>

      {/* Sign In Link */}
      <View style={styles.signInContainer} accessible={false}>
        <Text style={styles.alreadyText}>Already have an account? </Text>
        <LoginButton title="Sign in." variant="link" showLoading={false} />
      </View>
    </UpperRoundedLayout>
  );
};

const styles = StyleSheet.create({
  logoSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  anytimePayText: {
    fontSize: 18,
    color: '#333333',
    marginTop: 8,
    fontWeight: '500',
  },
  welcomeSection: {
    marginBottom: 32,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 18,
    color: '#333333',
    fontWeight: '500',
  },
  signUpButtonContainer: {
    marginBottom: 24,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  dividerText: {
    marginHorizontal: 16,
    color: '#666666',
    fontSize: 14,
  },
  socialButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 32,
  },
  socialButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  alreadyText: {
    color: '#333333',
    fontSize: 14,
  },
  loadingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  loadingText: {
    marginLeft: 8,
    color: '#666666',
    fontSize: 14,
  },
});

export default WelcomeScreen;
