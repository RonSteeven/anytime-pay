import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { VeepLogo } from '../components';

const { width } = Dimensions.get('window');

interface SplashScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Splash'>;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);

  // Scale the logo to fit nicely on screen
  const logoWidth = width * 0.65;
  const logoHeight = (logoWidth * 202) / 289; // Maintain aspect ratio

  return (
    <LinearGradient
      colors={[
        '#000000',
        '#000000',
        '#050802',
        '#0A1004',
        '#0F1806',
        '#182408',
        '#24360C',
        '#304810',
        '#3C5A14',
        '#486C18',
        '#547E1C',
        '#609020',
        '#6CA228',
        '#78B430',
        '#85BF3F',
      ]}
      start={{ x: 0.75, y: 0 }}
      end={{ x: 0.05, y: 1.01 }}
      locations={[0, 0.2, 0.28, 0.36, 0.44, 0.5, 0.56, 0.62, 0.68, 0.74, 0.8, 0.86, 0.91, 0.96, 1]}
      style={styles.container}
      accessible={true}
      accessibilityRole="none"
      accessibilityLabel="Veep Anytime Pay. Loading app."
    >
      <View style={styles.content}>
        <VeepLogo width={logoWidth} height={logoHeight} />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SplashScreen;

