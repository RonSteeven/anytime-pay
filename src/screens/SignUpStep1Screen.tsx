import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Platform,
  ActivityIndicator,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { Ionicons } from '@expo/vector-icons';
import { StepperLayout } from '../layouts';
import { useSignUpStore } from '../store/useSignUpStore';

type SignUpStep1ScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'SignUpStep1'>;
};

const SignUpStep1Screen: React.FC<SignUpStep1ScreenProps> = ({ navigation }) => {
  const { data, setStep1Data, isStep1Valid } = useSignUpStore();
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [ssnError, setSsnError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Local state synced with store
  const [dateOfBirth, setDateOfBirth] = useState<Date | null>(data.step1.dateOfBirth);
  const [ssnLastFour, setSsnLastFour] = useState(data.step1.ssnLastFour);

  // Sync local state with store on mount
  useEffect(() => {
    setDateOfBirth(data.step1.dateOfBirth);
    setSsnLastFour(data.step1.ssnLastFour);
  }, []);

  const formatDate = (date: Date | null): string => {
    if (!date) return '--/--/--';
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const year = String(date.getFullYear()).slice(-2);
    return `${month}/${day}/${year}`;
  };

  const handleSsnChange = (text: string) => {
    // Only allow numbers
    const numericText = text.replace(/[^0-9]/g, '');

    // Limit to 4 digits
    const limitedText = numericText.slice(0, 4);
    setSsnLastFour(limitedText);

    // Update store
    setStep1Data({ ssnLastFour: limitedText });

    // Validate: show error if not empty and not exactly 4 digits
    if (limitedText.length > 0 && limitedText.length < 4) {
      setSsnError(true);
    } else {
      setSsnError(false);
    }
  };

  const handleDateChange = (_event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDateOfBirth(selectedDate);
      // Update store
      setStep1Data({ dateOfBirth: selectedDate });
    }
  };

  const isFormValid = isStep1Valid();

  const handleNext = async () => {
    if (!isFormValid) return;

    setIsLoading(true);

    try {
      // TODO: Replace with actual API call
      console.log('🚀 [SIGN_UP] Sending Step 1 data to API...');
      console.log('📅 Date of Birth:', dateOfBirth);
      console.log('🔢 SSN Last Four:', ssnLastFour);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Simulate API error for testing (50% chance)
      const shouldFail = Math.random() > 0.5;

      if (shouldFail) {
        console.log('❌ [SIGN_UP] API returned error - credentials invalid');
        // Navigate to error screen with wrongCredentials variant
        navigation.navigate('Error', { variant: 'wrongCredentials' });
      } else {
        console.log('✅ [SIGN_UP] Step 1 completed successfully');
        navigation.navigate('SignUpStep2');
      }
    } catch (error) {
      console.error('❌ [SIGN_UP] API request failed:', error);
      // Navigate to error screen with wrongCredentials variant
      navigation.navigate('Error', { variant: 'wrongCredentials' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <StepperLayout
      currentStep={1}
      totalSteps={5}
      onBack={() => navigation.navigate('Welcome')}
    >
      {/* Title */}
      <Text style={styles.title}>Personal Information</Text>

      {/* Date of Birth */}
      <View style={styles.inputGroup}>
        <Text style={styles.label} nativeID="dobLabel">Date of birth:</Text>
        <TouchableOpacity
          style={styles.dateInput}
          onPress={() => setShowDatePicker(showDatePicker => !showDatePicker)}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel={`Date of birth: ${dateOfBirth ? formatDate(dateOfBirth) : 'not selected'}`}
          accessibilityHint="Tap to open date picker"
          accessibilityLabelledBy="dobLabel"
        >
          <Text style={[styles.dateText, !dateOfBirth && styles.placeholder]}>
            {formatDate(dateOfBirth)}
          </Text>
          <Ionicons name="calendar-outline" size={20} color="#999" />
        </TouchableOpacity>
      </View>

      {showDatePicker && (
        <DateTimePicker
          value={dateOfBirth || new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateChange}
          maximumDate={new Date()}
          collapsable
        />
      )}

      {/* SSN Last Four */}
      <View style={styles.inputGroup}>
        <Text style={styles.label} nativeID="ssnLabel">The last four digits of your SSN:</Text>
        <TextInput
          style={[
            styles.textInput,
            ssnError && styles.textInputError,
          ]}
          value={ssnLastFour}
          onChangeText={handleSsnChange}
          placeholder="••••"
          placeholderTextColor="#999"
          keyboardType="number-pad"
          maxLength={4}
          accessible={true}
          accessibilityLabel="Last four digits of SSN"
          accessibilityHint="Enter the last 4 digits of your Social Security Number"
          accessibilityLabelledBy="ssnLabel"
        />
        {ssnError && (
          <Text style={styles.errorText} accessibilityRole="alert">Please provide the last four digits</Text>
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
        accessibilityHint="Proceed to next step"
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
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 48,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
  },
  dateText: {
    fontSize: 16,
    color: '#000000',
  },
  placeholder: {
    color: '#999999',
  },
  textInput: {
    height: 48,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#000000',
    backgroundColor: '#FFFFFF',
  },
  textInputError: {
    borderColor: '#EF4444',
  },
  errorText: {
    fontSize: 12,
    color: '#EF4444',
    marginTop: 4,
  },
  nextButton: {
    height: 48,
    backgroundColor: '#85BF3F',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  nextButtonDisabled: {
    backgroundColor: '#D1D5DB',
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

export default SignUpStep1Screen;

