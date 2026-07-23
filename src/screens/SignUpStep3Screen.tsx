import React, { useState, useEffect, useRef } from 'react';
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
import { useSignUpStore, passwordConstraints, isPasswordValid } from '../store/useSignUpStore';
import Svg, { Circle, Path } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';

type SignUpStep3ScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'SignUpStep3'>;
};

// Constraint status icon components
const NeutralIcon = () => (
  <Svg width="11" height="11" viewBox="0 0 11 11" fill="none">
    <Circle cx="5.5" cy="5.5" r="5" stroke="#62636C" />
  </Svg>
);

const CheckIcon = () => (
  <Svg width="11" height="11" viewBox="0 0 11 11" fill="none">
    <Circle cx="5.5" cy="5.5" r="5" stroke="#00AA1C" />
    <Path
      d="M4.39349 6.90869L8.22996 3.13363C8.32049 3.04454 8.42612 3 8.54683 3C8.66755 3 8.77317 3.04454 8.86371 3.13363C8.95424 3.22272 8.99951 3.32858 8.99951 3.45122C8.99951 3.57387 8.95424 3.67958 8.86371 3.76837L4.71037 7.86637C4.61983 7.95546 4.51421 8 4.39349 8C4.27278 8 4.16715 7.95546 4.07662 7.86637L2.13009 5.951C2.03956 5.86192 1.9961 5.7562 1.99972 5.63385C2.00334 5.51151 2.05057 5.40564 2.14141 5.31626C2.23225 5.22687 2.33983 5.18233 2.46417 5.18263C2.58851 5.18292 2.69594 5.22747 2.78648 5.31626L4.39349 6.90869Z"
      fill="#00AA1C"
    />
  </Svg>
);

const ErrorIcon = () => (
  <Svg width="11" height="11" viewBox="0 0 11 11" fill="none">
    <Circle cx="5.5" cy="5.5" r="5" stroke="#D92B2B" />
    <Path
      d="M6.92188 4.07812L4.07812 6.92188M4.07812 4.07812L6.92188 6.92188"
      stroke="#D92B2B"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

type ConstraintStatus = 'neutral' | 'valid' | 'invalid';

interface ConstraintItemProps {
  status: ConstraintStatus;
  text: string;
}

const ConstraintItem: React.FC<ConstraintItemProps> = ({ status, text }) => {
  const getIcon = () => {
    switch (status) {
      case 'valid':
        return <CheckIcon />;
      case 'invalid':
        return <ErrorIcon />;
      default:
        return <NeutralIcon />;
    }
  };

  const getAccessibilityLabel = () => {
    switch (status) {
      case 'valid':
        return `${text}, met`;
      case 'invalid':
        return `${text}, not met`;
      default:
        return text;
    }
  };

  return (
    <View
      style={styles.constraintItem}
      accessible={true}
      accessibilityRole="text"
      accessibilityLabel={getAccessibilityLabel()}
    >
      {getIcon()}
      <Text style={[styles.constraintText, status === 'invalid' && styles.constraintTextError]}>
        {text}
      </Text>
    </View>
  );
};

const SignUpStep3Screen: React.FC<SignUpStep3ScreenProps> = ({ navigation }) => {
  const { data, setStep3Data, isStep3Valid } = useSignUpStore();
  const [isLoading, setIsLoading] = useState(false);

  const hasTyped = data.step3.password.length > 0;
  const [hasStartedTyping, setHasStartedTyping] = useState(hasTyped);
  const [hasStartedConfirm, setHasStartedConfirm] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showMismatchError, setShowMismatchError] = useState(false);

  // Local state synced with store
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Ref for debounce timeout
  const mismatchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Sync local state with store on mount
  useEffect(() => {
    setPassword(data.step3.password);
    setConfirmPassword(data.step3.confirmPassword);
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (mismatchTimeoutRef.current) {
        clearTimeout(mismatchTimeoutRef.current);
      }
    };
  }, []);

  const handlePasswordChange = (text: string) => {
    if (!hasStartedTyping) setHasStartedTyping(true);
    setPassword(text);
    setStep3Data({ password: text });

    // Hide mismatch error while typing and recalculate after delay
    if (confirmPassword.length > 0) {
      setShowMismatchError(false);
      if (mismatchTimeoutRef.current) {
        clearTimeout(mismatchTimeoutRef.current);
      }
      mismatchTimeoutRef.current = setTimeout(() => {
        if (text !== confirmPassword) {
          setShowMismatchError(true);
        }
      }, 1000);
    }
  };

  const handleConfirmPasswordChange = (text: string) => {
    if (!hasStartedConfirm) setHasStartedConfirm(true);
    setConfirmPassword(text);
    setStep3Data({ confirmPassword: text });

    // Hide error while typing, show after 1 second delay
    setShowMismatchError(false);
    if (mismatchTimeoutRef.current) {
      clearTimeout(mismatchTimeoutRef.current);
    }

    if (text.length > 0 && text !== password) {
      mismatchTimeoutRef.current = setTimeout(() => {
        setShowMismatchError(true);
      }, 1000);
    }
  };

  // Get constraint status
  const getConstraintStatus = (isValid: boolean): ConstraintStatus => {
    if (!hasStartedTyping) return 'neutral';
    return isValid ? 'valid' : 'invalid';
  };

  const isFormValid = isStep3Valid();

  const handleNext = async () => {
    if (!isFormValid) return;

    setIsLoading(true);

    try {
      console.log('🚀 [SIGN_UP] Sending Step 3 data to API...');
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Simulate API error for testing (50% chance)
      const shouldFail = Math.random() > 0.5;

      if (shouldFail) {
        console.log('❌ [SIGN_UP] API returned error');
        navigation.navigate('Error', { variant: 'generic' });
      } else {
        console.log('✅ [SIGN_UP] Step 3 completed successfully');
        navigation.navigate('SignUpStep4');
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
      currentStep={3}
      totalSteps={5}
      onBack={() => navigation.goBack()}
    >
      {/* Title */}
      <Text style={styles.title} accessibilityRole="header">Register on Veep</Text>

      {/* Password Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label} nativeID="passwordLabel">Password</Text>
        <View style={styles.passwordInputContainer}>
          <TextInput
            style={styles.passwordInput}
            value={password}
            onChangeText={handlePasswordChange}
            placeholder="Enter your password"
            placeholderTextColor="#999"
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            autoCorrect={false}
            accessible={true}
            accessibilityLabel="Password"
            accessibilityHint="Enter a password with at least 8 characters, one uppercase letter, one number, and one special character"
            accessibilityLabelledBy="passwordLabel"
          />
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowPassword(!showPassword)}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel={showPassword ? "Hide password" : "Show password"}
          >
            <Ionicons
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color="#999"
            />
          </TouchableOpacity>
        </View>

        {/* Password Constraints */}
        <View
          style={styles.constraintsContainer}
          accessible={true}
          accessibilityRole="list"
          accessibilityLabel="Password requirements"
        >
          <ConstraintItem
            status={getConstraintStatus(passwordConstraints.minLength(password))}
            text="Minimum 8 characters"
          />
          <ConstraintItem
            status={getConstraintStatus(passwordConstraints.hasUppercase(password))}
            text="At least one uppercase letter"
          />
          <ConstraintItem
            status={getConstraintStatus(passwordConstraints.hasNumber(password))}
            text="At least one number"
          />
          <ConstraintItem
            status={getConstraintStatus(passwordConstraints.hasSpecialChar(password))}
            text="At least 1 special character (e.g., ! @ # $ % ^ & *)"
          />
        </View>
      </View>

      {/* Confirm Password Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label} nativeID="confirmPasswordLabel">Repeat your password</Text>
        <View style={styles.passwordInputContainer}>
          <TextInput
            style={styles.passwordInput}
            value={confirmPassword}
            onChangeText={handleConfirmPasswordChange}
            placeholder="Enter your password"
            placeholderTextColor="#999"
            secureTextEntry={!showConfirmPassword}
            autoCapitalize="none"
            autoCorrect={false}
            accessible={true}
            accessibilityLabel="Confirm password"
            accessibilityHint="Re-enter your password to confirm"
            accessibilityLabelledBy="confirmPasswordLabel"
          />
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowConfirmPassword(!showConfirmPassword)}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
          >
            <Ionicons
              name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color="#999"
            />
          </TouchableOpacity>
        </View>

        {/* Password Mismatch Error */}
        {showMismatchError && (
          <View
            style={styles.constraintsContainer}
            accessible={true}
            accessibilityRole="alert"
            accessibilityLiveRegion="polite"
          >
            <ConstraintItem status="invalid" text="Passwords do not match" />
          </View>
        )}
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
        accessibilityHint="Proceed to biometrics setup"
        accessibilityState={{ disabled: !isFormValid || isLoading }}
      >
        {isLoading ? (
          <ActivityIndicator color="#FFFFFF" accessibilityLabel="Loading" />
        ) : (
          <Text style={[styles.nextButtonText, !isFormValid && styles.nextButtonTextDisabled]}>
            Next
          </Text>
        )}
      </TouchableOpacity>
    </StepperLayout>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '400',
    color: '#000000',
    marginBottom: 8,
  },
  passwordInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  passwordInput: {
    flex: 1,
    height: 48,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#000000',
  },
  eyeButton: {
    paddingHorizontal: 12,
    height: 48,
    justifyContent: 'center',
  },
  constraintsContainer: {
    marginTop: 12,
    gap: 6,
  },
  constraintItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  constraintText: {
    fontSize: 12,
    color: '#62636C',
  },
  constraintTextError: {
    color: '#D92B2B',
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
});

export default SignUpStep3Screen;

