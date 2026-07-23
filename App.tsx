import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, LinkingOptions } from '@react-navigation/native';
import * as Linking from 'expo-linking';
import { ThemeProvider } from './src/contexts';
import { RootNavigator } from './src/navigation';
import { RootStackParamList } from './src/types';
import { useAuthStore } from './src/store';

// Deep linking configuration
const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [
    Linking.createURL('/'),
  ],
  config: {
    screens: {
      Splash: 'splash',
      Onboarding: 'onboarding',
      Welcome: 'welcome',
      WelcomeBack: 'welcome-back',
      Home: 'home',
    },
  },
  // Custom function to get the initial URL
  async getInitialURL() {
    const url = await Linking.getInitialURL();
    if (url) {
      console.log('Initial URL:', url);
      return url;
    }
    return null;
  },
  // Custom function to subscribe to URL changes
  subscribe(listener) {
    const subscription = Linking.addEventListener('url', ({ url }) => {
      console.log('Deep link received:', url);
      listener(url);
    });
    return () => subscription.remove();
  },
};

export default function App() {
  const { initializeAuth } = useAuthStore();

  // Initialize auth state on app start
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  return (
    <ThemeProvider>
      <NavigationContainer
        linking={linking}
        onStateChange={(state) => {
          // Optional: Track navigation state changes for debugging
          if (__DEV__) {
            console.log('Navigation state:', state?.routes[state.index]?.name);
          }
        }}
      >
        <StatusBar style="light" />
        <RootNavigator />
      </NavigationContainer>
    </ThemeProvider>
  );
}
