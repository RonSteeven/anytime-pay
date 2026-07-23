import React from 'react';
import { View, Text, StyleSheet, Dimensions, Image, ImageSourcePropType } from 'react-native';
import { GoldCoin, BlackCoin, SilverCoin } from './coins';

const { width } = Dimensions.get('window');

interface OnboardingSlideProps {
  title: string;
  description: string;
  variant: 'single' | 'multiple' | 'scattered' | 'duo';
  image?: ImageSourcePropType;
}

const OnboardingSlide: React.FC<OnboardingSlideProps> = ({
  title,
  description,
  variant,
  image,
}) => {
  const renderCoins = () => {
    switch (variant) {
      case 'single':
        return (
          <View style={styles.singleCoinContainer}>
            {image ? (
              <Image source={image} style={styles.coinImage} resizeMode="contain" />
            ) : (
              <GoldCoin size={180} />
            )}
          </View>
        );
      case 'multiple':
        return (
          <View style={styles.multipleCoinContainer}>
            {image ? (
              <Image source={image} style={styles.coinImage} resizeMode="contain" />
            ) : (
              <>
                <View style={styles.topRow}>
                  <SilverCoin size={80} style={styles.silverCoin} />
                  <BlackCoin size={90} style={styles.blackCoinTop} />
                </View>
                <GoldCoin size={160} style={styles.goldCoinCenter} />
                <BlackCoin size={80} style={styles.blackCoinBottom} />
              </>
            )}
          </View>
        );
      case 'scattered':
        return (
          <View style={styles.scatteredCoinContainer}>
            {image ? (
              <Image source={image} style={styles.coinImage} resizeMode="contain" />
            ) : (
              <>
                <View style={styles.scatteredRow}>
                  <GoldCoin size={140} style={styles.goldCoinLeft} />
                  <BlackCoin size={100} style={styles.blackCoinRight} />
                </View>
                <BlackCoin size={90} style={styles.blackCoinScatteredBottom} />
              </>
            )}
          </View>
        );
      case 'duo':
        return (
          <View style={styles.duoCoinContainer}>
            {image ? (
              <Image source={image} style={styles.coinImage} resizeMode="contain" />
            ) : (
              <>
                <GoldCoin size={150} style={styles.goldCoinDuo} />
                <BlackCoin size={100} style={styles.blackCoinDuo} />
              </>
            )}
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View
      style={styles.slide}
      accessible={true}
      accessibilityRole="text"
      accessibilityLabel={`${title}. ${description}`}
    >
      <View style={styles.imageContainer} accessible={false} importantForAccessibility="no-hide-descendants">
        {renderCoins()}
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title} accessibilityRole="header">{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  slide: {
    width,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  textContainer: {
    paddingHorizontal: 40,
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: 24,
  },
  // Coin image style
  coinImage: {
    width: 270,
    height: 405,
  },
  // Single coin layout
  singleCoinContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Multiple coins layout
  multipleCoinContainer: {
    width: width * 0.8,
    height: 300,
    position: 'relative',
    alignItems: 'center',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
  },
  silverCoin: {
    transform: [{ rotate: '-15deg' }],
  },
  blackCoinTop: {
    transform: [{ rotate: '15deg' }],
  },
  goldCoinCenter: {
    marginTop: -20,
  },
  blackCoinBottom: {
    position: 'absolute',
    bottom: 20,
    right: 40,
    transform: [{ rotate: '20deg' }],
  },
  // Scattered coins layout
  scatteredCoinContainer: {
    width: width * 0.8,
    height: 280,
    alignItems: 'center',
  },
  scatteredRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goldCoinLeft: {
    transform: [{ rotate: '-10deg' }],
  },
  blackCoinRight: {
    marginLeft: -20,
    transform: [{ rotate: '15deg' }],
  },
  blackCoinScatteredBottom: {
    marginTop: -10,
    marginLeft: 60,
    transform: [{ rotate: '25deg' }],
  },
  // Duo coins layout
  duoCoinContainer: {
    width: width * 0.7,
    height: 260,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goldCoinDuo: {
    transform: [{ rotate: '-15deg' }],
  },
  blackCoinDuo: {
    marginTop: -30,
    marginLeft: 80,
    transform: [{ rotate: '20deg' }],
  },
});

export default OnboardingSlide;

