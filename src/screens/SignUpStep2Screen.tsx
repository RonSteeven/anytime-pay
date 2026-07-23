import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { StepperLayout } from '../layouts';
import { useSignUpStore } from '../store/useSignUpStore';

type SignUpStep2ScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'SignUpStep2'>;
};

const SignUpStep2Screen: React.FC<SignUpStep2ScreenProps> = ({ navigation }) => {
  const { data, setStep2Data, isStep2Valid } = useSignUpStore();
  const [isLoading, setIsLoading] = useState(false);

  // Local state synced with store
  const [email, setEmail] = useState(data.step2.email);
  const firstName = data.step2.firstName || 'User'; // Get first name from previous step/API

  // Sync local state with store on mount
  useEffect(() => {
    setEmail(data.step2.email);
  }, []);

  const handleEmailChange = (text: string) => {
    setEmail(text);
    setStep2Data({ email: text });
  };

  const isFormValid = isStep2Valid();

  const handleNext = async () => {
    if (!isFormValid) return;

    setIsLoading(true);

    try {
      // TODO: Replace with actual API call
      console.log('🚀 [SIGN_UP] Sending Step 2 data to API...');
      console.log('📧 Email:', email);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Simulate API error for testing (50% chance)
      const shouldFail = Math.random() > 0.5;

      if (shouldFail) {
        console.log('❌ [SIGN_UP] API returned error - email invalid');
        navigation.navigate('Error', { variant: 'generic' });
      } else {
        console.log('✅ [SIGN_UP] Step 2 completed successfully');
        navigation.navigate('SignUpStep3');
      }
    } catch (error) {
      console.error('❌ [SIGN_UP] API request failed:', error);
      navigation.navigate('Error', { variant: 'generic' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <StepperLayout
      currentStep={2}
      totalSteps={5}
      onBack={() => navigation.goBack()}
    >
      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Hi {firstName},</Text>
        <Text style={styles.subtitle}>Let's create your Veep account!</Text>
      </View>

      {/* Email Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label} nativeID="emailLabel">Email</Text>
        <TextInput
          style={styles.textInput}
          value={email}
          onChangeText={handleEmailChange}
          placeholder="Sislam@gmail.com"
          placeholderTextColor="#999"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          accessible={true}
          accessibilityLabel="Email address"
          accessibilityHint="Enter your email address"
          accessibilityLabelledBy="emailLabel"
        />
        <Text style={styles.helperText}>
          This is the email your employer has on record
        </Text>
      </View>

      {/* Next Button */}
      <TouchableOpacity
        style={[
          styles.nextButton,
          (!isFormValid || isLoading) && styles.nextButtonDisabled,
        ]}
        onPress={handleNext}
        disabled={!isFormValid || isLoading}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel={isLoading ? "Loading" : "Next"}
        accessibilityHint="Proceed to next step"
        accessibilityState={{ disabled: !isFormValid || isLoading }}
      >
        {isLoading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={[styles.nextButtonText, !isFormValid && styles.nextButtonTextDisabled]}>
            Next
          </Text>
        )}
      </TouchableOpacity>

      {/* Privacy Notice */}
      <Text style={styles.privacyText}>
        Veep will never share your personal account information.
      </Text>
    </StepperLayout>
  );
};

const styles = StyleSheet.create({
  titleContainer: {
    gap: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000000',
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000000',
    marginBottom: 8,
  },
  textInput: {
    height: 48,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#62636C',
    // backgroundColor: '#E7E8EC',
  },
  helperText: {
    fontSize: 12,
    color: '#999999',
    marginTop: 8,
    textAlign: 'center',
  },
  nextButton: {
    height: 52,
    backgroundColor: '#1A1A1A',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  nextButtonDisabled: {
    backgroundColor: '#B9BBC6',
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  nextButtonTextDisabled: {
    color: '#9CA3AF',
  },
  privacyText: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
    marginTop: 16,
  },
});

export default SignUpStep2Screen;

