import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Dimensions, Alert, ActivityIndicator } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { GreenLogo } from '../assets/icons';
import { UpperRoundedLayout } from '../layouts';
import { Button } from '../components';
import { initiateLogin } from '../services/auth';

const { width } = Dimensions.get('window');

interface WelcomeBackScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, 'WelcomeBack'>;
}

const WelcomeBackScreen: React.FC<WelcomeBackScreenProps> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (isLoading) return;

    setIsLoading(true);
    try {
      await initiateLogin();
      // Navigation will happen automatically via deep link callback
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert(
        'Login Failed',
        'Unable to start the login process. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendVerification = () => {
    handleLogin();
  };

  const handleSignUp = () => {
    navigation.replace('Welcome');
  };

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const logoWidth = width * 0.4;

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

      {/* Welcome Back Text */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeTitle} accessibilityRole="header">Welcome back!</Text>
      </View>

      {/* Email Input */}
      <View style={styles.inputSection}>
        <Text style={styles.inputLabel} nativeID="emailLabel">Please enter your email</Text>
        <TextInput
          style={styles.textInput}
          placeholder="xxxxx@email.com"
          placeholderTextColor="#999999"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          accessible={true}
          accessibilityLabel="Email address"
          accessibilityHint="Enter your email address to sign in"
          accessibilityLabelledBy="emailLabel"
        />
      </View>

      {/* Send Verification Button */}
      <View style={styles.buttonContainer}>
        <Button
          title="Sign in"
          onPress={handleSendVerification}
          disabled={!isEmailValid || isLoading}
        />
      </View>

      {/* Loading Indicator */}
      {isLoading && (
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

      {/* Sign Up Link */}
      <View style={styles.signUpContainer} accessible={false}>
        <Text style={styles.noAccountText}>No account yet? </Text>
        <Button variant="link" title="Sign up." onPress={handleSignUp} />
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
    marginBottom: 24,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#000000',
  },
  inputSection: {
    marginBottom: 32,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#000000',
  },
  buttonContainer: {
    marginBottom: 24,
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  noAccountText: {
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

export default WelcomeBackScreen;

