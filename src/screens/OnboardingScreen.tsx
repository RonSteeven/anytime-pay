import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
	View,
	Text,
	StyleSheet,
	Dimensions,
	FlatList,
	TouchableOpacity,
	ViewToken,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { OnboardingSlide, Button, LoginButton } from '../components';
import { AUTO_SCROLL_INTERVAL as ENV_AUTO_SCROLL_INTERVAL } from '@env';

const { width } = Dimensions.get('window');

const DEFAULT_AUTO_SCROLL_INTERVAL = 5000;
const AUTO_SCROLL_INTERVAL = ENV_AUTO_SCROLL_INTERVAL
	? Number(ENV_AUTO_SCROLL_INTERVAL) || DEFAULT_AUTO_SCROLL_INTERVAL
	: DEFAULT_AUTO_SCROLL_INTERVAL;

interface OnboardingScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;
}

const slides = [
  {
    id: '1',
    title: 'Your Money, Your Timing',
    description: "Access your earned pay instantly! Your money, your control, your peace of mind.",
    variant: 'single' as const,
    image: require('../assets/images/coin-1.png'),
  },
  {
    id: '2',
    title: 'Bye-Bye Predatory Loans and High-Interest Credit',
    description: 'Avoid high interest fees and the stress. Use your earned pay that’s safe, fair, and fully transparent.',
    variant: 'multiple' as const,
    image: require('../assets/images/coin-2.png'),
  },
  {
    id: '3',
    title: 'Safe by Design',
    description: 'Enjoy a secure experience powered by regulated community banks that never sell your personal data.',
    variant: 'scattered' as const,
    image: require('../assets/images/coin-3.png'),
  },
  {
    id: '4',
    title: 'Financial Peace, Finally',
    description: 'Stay ahead of your finances with a smarter, easier approach to managing your day-to-day money.',
    variant: 'duo' as const,
    image: require('../assets/images/coin-4.png'),
  },
];

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const scrollToIndex = useCallback((index: number) => {
    flatListRef.current?.scrollToIndex({ index, animated: true });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (currentIndex + 1) % slides.length;
      scrollToIndex(nextIndex);
    }, AUTO_SCROLL_INTERVAL);
    return () => clearInterval(timer);
  }, [currentIndex, scrollToIndex]);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setCurrentIndex(viewableItems[0].index);
      }
    }
  ).current;

  const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const handleSkip = () => navigation.replace('Welcome');
  const handleSignUp = () => navigation.replace('Welcome');

  const renderSlide = ({ item }: { item: typeof slides[0] }) => (
    <OnboardingSlide title={item.title} description={item.description} variant={item.variant} image={item.image} />
  );

  return (
    <View style={styles.container} accessible={false}>
      <LinearGradient
        colors={['#000000', '#000000', '#050802', '#0A1004', '#0F1806', '#182408', '#24360C', '#304810', '#3C5A14', '#486C18', '#547E1C', '#609020', '#6CA228', '#78B430', '#85BF3F']}
        start={{ x: 0.75, y: 0 }}
        end={{ x: 0.05, y: 1.01 }}
        locations={[0, 0.2, 0.28, 0.36, 0.44, 0.5, 0.56, 0.62, 0.68, 0.74, 0.8, 0.86, 0.91, 0.96, 1]}
        style={styles.bannerContainer}
      >
        <TouchableOpacity
          style={styles.skipButton}
          onPress={handleSkip}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Skip onboarding"
          accessibilityHint="Skip to the welcome screen"
        >
          <Text style={styles.skipText}><Text style={styles.skipTextUnderline}>Skip</Text> {'>'}</Text>
        </TouchableOpacity>
        <FlatList
          ref={flatListRef}
          data={slides}
          renderItem={renderSlide}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          style={styles.carousel}
          getItemLayout={(_, index) => ({ length: width, offset: width * index, index })}
          accessible={true}
          accessibilityRole="adjustable"
          accessibilityLabel={`Onboarding slides. Slide ${currentIndex + 1} of ${slides.length}`}
          accessibilityHint="Swipe left or right to navigate between slides"
        />
        <View
          style={styles.pagination}
          accessible={true}
          accessibilityRole="text"
          accessibilityLabel={`Page ${currentIndex + 1} of ${slides.length}`}
        >
          {slides.map((_, index) => (
            <View key={index} style={[styles.dot, index === currentIndex ? styles.activeDot : styles.inactiveDot]} />
          ))}
        </View>
      </LinearGradient>
      <View style={styles.bottomSection}>
        <Button title="Sign up" onPress={handleSignUp} />
        <View style={styles.signInContainer} accessible={false}>
          <Text style={styles.alreadyText}>Already have an account? </Text>
          <LoginButton variant="link" title="Sign in" showLoading={false} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  bannerContainer: { flex: 1, borderBottomLeftRadius: 20, borderBottomRightRadius: 20, overflow: 'hidden' },
  skipButton: { position: 'absolute', top: 60, right: 20, zIndex: 10 },
  skipText: { color: '#FFFFFF', fontSize: 16, fontWeight: '500' },
  skipTextUnderline: { textDecorationLine: 'underline' },
  carousel: { flex: 1, marginTop: 80 },
  pagination: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 24, paddingBottom: 24 },
  dot: { width: 24, height: 4, borderRadius: 2, marginHorizontal: 4 },
  activeDot: { backgroundColor: '#FFFFFF' },
  inactiveDot: { backgroundColor: 'rgba(255, 255, 255, 0.3)' },
  bottomSection: { backgroundColor: '#FFFFFF', paddingHorizontal: 24, paddingTop: 24, paddingBottom: 40 },
  signInContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 16 },
  alreadyText: { color: '#333333', fontSize: 14 },
});

export default OnboardingScreen;
