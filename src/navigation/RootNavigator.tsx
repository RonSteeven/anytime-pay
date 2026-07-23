import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import {
  SplashScreen,
  OnboardingScreen,
  WelcomeScreen,
  WelcomeBackScreen,
  HomeScreen,
  NudgeScreen,
  ProfileScreen,
  SignUpStep1Screen,
  SignUpStep2Screen,
  SignUpStep3Screen,
  SignUpStep4Screen,
  SignUpStep5Screen,
  ErrorScreen,
} from '../screens';

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="WelcomeBack" component={WelcomeBackScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Nudge" component={NudgeScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="SignUpStep1" component={SignUpStep1Screen} />
      <Stack.Screen name="SignUpStep2" component={SignUpStep2Screen} />
      <Stack.Screen name="SignUpStep3" component={SignUpStep3Screen} />
      <Stack.Screen name="SignUpStep4" component={SignUpStep4Screen} />
      <Stack.Screen name="SignUpStep5" component={SignUpStep5Screen} />
      <Stack.Screen name="Error" component={ErrorScreen} />
    </Stack.Navigator>
  );
};

export default RootNavigator;

