import { ErrorVariant } from '../screens/ErrorScreen';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Welcome: undefined;
  WelcomeBack: undefined;
  Home: undefined;
  Nudge: undefined;
  Profile: undefined;
  SignUpStep1: undefined;
  SignUpStep2: undefined;
  SignUpStep3: undefined;
  SignUpStep4: undefined;
  SignUpStep5: undefined;
  Error: { variant?: ErrorVariant };
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

export type Tabs = 'Home' | 'Nudge' | 'Transactions' | 'History' | 'Profile';