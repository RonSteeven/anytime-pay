import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
	View,
	Text,
	StyleSheet,
	Image,
	FlatList,
	Dimensions,
	ViewToken,
	Linking,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../store';
import { RootStackParamList } from '../types';
import { HomeLayout } from '../layouts';
import { WellnessScoreCard } from '../components';
import Button from '../components/Button';
import { AUTO_SCROLL_INTERVAL as ENV_AUTO_SCROLL_INTERVAL } from '@env';

const DEFAULT_NUDGE_URL = 'https://nudge-veep.com';

type NudgeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Nudge'>;

const { width: screenWidth } = Dimensions.get('window');
const CARD_WIDTH = screenWidth - 32; // Full width minus padding
const CAROUSEL_ITEM_WIDTH = CARD_WIDTH - 40; // Card width minus card padding (20 on each side)

const DEFAULT_AUTO_SCROLL_INTERVAL = 5000;
const AUTO_SCROLL_INTERVAL = ENV_AUTO_SCROLL_INTERVAL
	? Number(ENV_AUTO_SCROLL_INTERVAL) || DEFAULT_AUTO_SCROLL_INTERVAL
	: DEFAULT_AUTO_SCROLL_INTERVAL;

// Carousel data
const carouselItems = [
  {
    id: 1,
    image: require('../assets/images/NudgeCarousel/focus.png'),
    description: 'Personalised financial education',
  },
  {
    id: 2,
    image: require('../assets/images/NudgeCarousel/robot.png'),
    description: 'AI-powered financial coach',
  },
  {
    id: 3,
    image: require('../assets/images/NudgeCarousel/high-bars.png'),
    description: 'Clear financial health score',
  },
  {
    id: 4,
    image: require('../assets/images/NudgeCarousel/bell.png'),
    description: 'Smart nudges and reminders',
  },
  {
    id: 5,
    image: require('../assets/images/NudgeCarousel/books.png'),
    description: 'Better understanding of your benefits',
  },
  {
    id: 6,
    image: require('../assets/images/NudgeCarousel/world.png'),
    description: 'Less financial stress, more confidence',
  },
];

const NudgeScreen: React.FC = () => {
  const navigation = useNavigation<NudgeScreenNavigationProp>();
  const { user, isUserLoading, nudgeUrl } = useAuthStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const scrollToIndex = useCallback((index: number) => {
    flatListRef.current?.scrollToIndex({ index, animated: true });
  }, []);

  // Auto-scroll carousel
  useEffect(() => {
    const timer = setInterval(() => {
      try {
        const nextIndex = (activeIndex + 1) % carouselItems.length;
        scrollToIndex(nextIndex);
      } catch (error) {
        console.error('Auto-scroll error:', error);
      }
    }, AUTO_SCROLL_INTERVAL);
    return () => clearInterval(timer);
  }, [activeIndex, scrollToIndex]);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setActiveIndex(viewableItems[0].index);
      }
    }
  ).current;

  const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const handleExplorePress = async () => {
    const url = nudgeUrl || DEFAULT_NUDGE_URL;
    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
      }
    } catch (error) {
      console.error('Failed to open URL:', error);
    }
  };

  const renderCarouselItem = ({ item }: { item: typeof carouselItems[0] }) => (
    <View
      style={styles.carouselItem}
      accessible={true}
      accessibilityRole="text"
      accessibilityLabel={item.description}
    >
      <Image
        source={item.image}
        style={styles.carouselImage}
        resizeMode="contain"
        accessible={false}
      />
      <Text style={styles.carouselDescription}>{item.description}</Text>
    </View>
  );

  return (
    <HomeLayout
      screenName="Nudge"
      userName={user?.fullName || 'User'}
      userImageUrl={undefined}
      onNotificationPress={() => console.log('Notification pressed')}
      onSettingsPress={() => console.log('Settings pressed')}
      onHomePress={() => navigation.navigate('Home')}
      onNudgePress={() => {}}
      onProfilePress={() => navigation.navigate('Profile')}
      activeTab="Nudge"
      isLoading={isUserLoading}
    >
      {/* Carousel Card */}
      <View
        style={styles.carouselCard}
        accessible={true}
        accessibilityRole="none"
        accessibilityLabel="Nudge financial wellbeing program"
      >
        <Text style={styles.carouselTitle} accessibilityRole="header">Your global financial wellbeing{'\n'}program partner</Text>

        <FlatList
          ref={flatListRef}
          data={carouselItems}
          renderItem={renderCarouselItem}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          style={styles.carousel}
          getItemLayout={(_, index) => ({
            length: CAROUSEL_ITEM_WIDTH,
            offset: CAROUSEL_ITEM_WIDTH * index,
            index,
          })}
          accessible={true}
          accessibilityRole="adjustable"
          accessibilityLabel={`Feature carousel. Item ${activeIndex + 1} of ${carouselItems.length}: ${carouselItems[activeIndex].description}`}
          accessibilityHint="Swipe left or right to see more features"
        />

        {/* Pagination dots */}
        <View
          style={styles.pagination}
          accessible={true}
          accessibilityRole="text"
          accessibilityLabel={`Page ${activeIndex + 1} of ${carouselItems.length}`}
        >
          {carouselItems.map((_, index) => (
            <View
              key={index}
              style={[
                styles.paginationDot,
                index === activeIndex && styles.paginationDotActive,
              ]}
            />
          ))}
        </View>
      </View>

      {/* Explore Nudge Button */}
      <Button title="Explore Nudge" variant="contained" onPress={handleExplorePress} />

      {/* Improve text */}
      <Text
        style={styles.improveText}
        accessible={true}
        accessibilityRole="text"
      >
        Improve your wellness score by{'\n'}learning with Nudge
      </Text>

      {/* Wellness Score Card */}
      <WellnessScoreCard score={user?.EWAScore || 0} isLoading={isUserLoading} />
    </HomeLayout>
  );
};

const styles = StyleSheet.create({
  carouselCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#8B8D98',
    padding: 20,
	  shadowColor: '#000000',
	  shadowOffset: { width: 0, height: 2 },
	  shadowOpacity: 0.54,
	  shadowRadius: 5.5,
    elevation: 5,
  },
  carouselTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 20,
  },
  carousel: {
    flexGrow: 0,
  },
  carouselItem: {
    width: CAROUSEL_ITEM_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  carouselImage: {
    width: 60,
    height: 60,
    marginBottom: 12,
  },
  carouselDescription: {
    fontSize: 13,
    color: '#000000',
    textAlign: 'center',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    gap: 6,
  },
  paginationDot: {
    width: 24,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E7E8EC',
  },
  paginationDotActive: {
    backgroundColor: '#85BF3F',
  },
  improveText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000000',
    lineHeight: 21,
  },
});

export default NudgeScreen;

