import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { ErrorLayout } from '../layouts';

export type ErrorVariant = 'wrongCredentials' | 'generic';

type ErrorScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Error'>;
  route: RouteProp<RootStackParamList, 'Error'>;
};

const errorMessages: Record<ErrorVariant, { title: string; subtitle: string }> = {
  wrongCredentials: {
    title: "We couldn't verify those credentials.",
    subtitle: 'Please try again or contact your employer.',
  },
  generic: {
    title: 'Oops! Something went wrong. Please try again in a few minutes.',
    subtitle: '',
  },
};

const ErrorScreen: React.FC<ErrorScreenProps> = ({ navigation, route }) => {
  const variant = route.params?.variant ?? 'generic';
  const { title, subtitle } = errorMessages[variant];

  const handleTryAgain = () => {
    navigation.goBack();
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <ErrorLayout onBack={handleBack}>
      {/* Error Icon */}
      <View
        style={styles.iconContainer}
        accessible={true}
        accessibilityRole="image"
        accessibilityLabel="Error icon"
      >
        <View style={styles.iconCircle}>
          <Image
            source={require('../assets/images/ErrorIcon.png')}
            style={styles.errorIcon}
            resizeMode="contain"
            accessible={false}
          />
        </View>
      </View>

      {/* Error Message */}
      <View
        style={styles.messageContainer}
        accessible={true}
        accessibilityRole="text"
        accessibilityLabel={`${title} ${subtitle}`}
      >
        <Text style={styles.messageTitle}>{title}</Text>
        <Text style={styles.messageSubtitle}>{subtitle}</Text>
      </View>

      {/* Try Again Button */}
      <TouchableOpacity
        style={styles.tryAgainButton}
        onPress={handleTryAgain}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel="Try again"
        accessibilityHint="Return to sign up form to try again"
      >
        <Text style={styles.tryAgainButtonText}>Try again</Text>
      </TouchableOpacity>
    </ErrorLayout>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    marginTop: 32,
    marginBottom: 32,
  },
  iconCircle: {
    width: 160,
    height: 160,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorIcon: {
    width: 160,
    height: 160,
  },
  messageContainer: {
    marginBottom: 40,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  messageTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 8,
  },
  messageSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    textAlign: 'center',
  },
  tryAgainButton: {
    width: '100%',
    height: 48,
    backgroundColor: '#000000',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tryAgainButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default ErrorScreen;

