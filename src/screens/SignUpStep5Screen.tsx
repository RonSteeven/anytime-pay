import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Image,
} from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { StepperLayout } from '../layouts';
import Alert from '../components/Alert';

type SignUpStep5ScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'SignUpStep5'>;
};

// Checkbox component
const Checkbox: React.FC<{ checked: boolean; onPress: () => void }> = ({ checked, onPress }) => (
  <TouchableOpacity onPress={onPress} style={styles.checkbox}>
    {checked ? (
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Rect x={2} y={2} width={20} height={20} rx={4} fill="#7AB83D" />
        <Path
          d="M7 12L10.5 15.5L17 9"
          stroke="white"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    ) : (
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Rect x={2.5} y={2.5} width={19} height={19} rx={3.5} stroke="#D1D5DB" />
      </Svg>
    )}
  </TouchableOpacity>
);

const SignUpStep5Screen: React.FC<SignUpStep5ScreenProps> = ({ navigation }) => {
  const [isAgreed, setIsAgreed] = useState(false);

  const handleConnect = async () => {
    if (!isAgreed) return;
    console.log('🏦 [SIGN_UP] Connecting bank account...');
    // TODO: Implement Plaid connection
    navigation.navigate('Home');
  };

  const handleTermsPress = () => {
    // TODO: Open terms and conditions
    Linking.openURL('https://veep.com/terms');
  };

  return (
    <StepperLayout
      currentStep={5}
      totalSteps={5}
      onBack={() => navigation.goBack()}
    >
      <Text style={styles.title}>Connect your bank account</Text>

      <Text style={styles.subtitle}>
        Plaid is a secure, trusted service that helps you link your bank account safely so you can use Veep with confidence.
      </Text>

      <View style={styles.logoContainer}>
        <Image
          source={require('../assets/images/circled-veep-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <Alert
        variant="info"
        message="Connect your payroll account to boost your wellness score and increase your EWA allowance."
        style={styles.alert}
      />

      <View style={styles.termsContainer}>
        <Checkbox checked={isAgreed} onPress={() => setIsAgreed(!isAgreed)} />
        <Text style={styles.termsText}>
          I agree to the{' '}
          <Text style={styles.termsLink} onPress={handleTermsPress}>
            Terms and Conditions
          </Text>{' '}
          and authorize access to my financial information.
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.connectButton, !isAgreed && styles.connectButtonDisabled]}
        onPress={handleConnect}
        disabled={!isAgreed}
      >
        <Text style={[styles.connectButtonText, !isAgreed && styles.connectButtonTextDisabled]}>
          Connect
        </Text>
      </TouchableOpacity>

      <Text style={styles.disclaimer}>
        Veep will never share your personal account information.
      </Text>
    </StepperLayout>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '300',
    color: '#000000',
    marginBottom: 24,
    lineHeight: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 140,
    height: 140,
  },
  alert: {
    marginBottom: 24,
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 24,
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
  },
  termsText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '400',
    color: '#000000',
    lineHeight: 20,
  },
  termsLink: {
    textDecorationLine: 'underline',
    fontWeight: '500',
  },
  connectButton: {
    height: 52,
    backgroundColor: '#1A1A1A',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  connectButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  connectButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  connectButtonTextDisabled: {
    color: '#9CA3AF',
  },
  disclaimer: {
    fontSize: 14,
    fontWeight: '400',
    color: '#6B7280',
    textAlign: 'center',
  },
});

export default SignUpStep5Screen;

