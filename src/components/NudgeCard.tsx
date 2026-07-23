import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

interface NudgeCardProps {
  title?: string;
  body?: string;
  isLoading?: boolean;
}


export const NudgeCard: React.FC<NudgeCardProps> = ({
  title = 'Your Financial Wellbeing Starts Here',
  body = 'Explore impactful, personalized education from Nudge Global to help you build confidence, improve money habits, and take control of your financial future.',
  isLoading = false,
}) => {
  const navigation = useNavigation();
  const handleExplorePress = async () => {
    navigation.navigate('Nudge');
  };

  if (isLoading) {
    return (
      <View
        style={styles.card}
        accessible={true}
        accessibilityRole="none"
        accessibilityLabel="Loading financial wellness content"
      >
        <Image
          source={require('../assets/images/nudge-background.png')}
          style={styles.backgroundImage}
          resizeMode="cover"
          accessible={false}
        />
        <View style={styles.content}>
          <Text style={styles.title}>Loading...</Text>
        </View>
      </View>
    );
  }

  return (
    <View
      style={styles.card}
      accessible={false}
      accessibilityRole="none"
    >
      <Image
        source={require('../assets/images/nudge-background.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
        accessible={false}
      />

      <View style={styles.content} accessible={true} accessibilityRole="text">
        <Text style={styles.title} accessibilityRole="header">{title}</Text>
        <Text style={styles.description}>
          {body}
        </Text>
      </View>
      <View style={styles.bottomContent}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            onPress={handleExplorePress}
            style={styles.button}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Explore Nudge"
            accessibilityHint="Opens the Nudge financial wellness education screen"
          >
            <Text style={styles.buttonText}>Explore Nudge</Text>
          </TouchableOpacity>
        </View>

        {/* Nudge Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/images/nudge-logo.png')}
            style={styles.logoImage}
            resizeMode="contain"
            accessible={true}
            accessibilityRole="image"
            accessibilityLabel="Nudge Global logo"
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#8B8D98',
    shadowColor: '#000000',
	  shadowOffset: { width: 0, height: 2 },
	  shadowOpacity: 0.54,
	  shadowRadius: 5.5,
    elevation: 5,
    position: 'relative',
    overflow: 'hidden',
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    opacity: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 12,
  },
  description: {
    fontSize: 12,
    lineHeight: 15,
    marginBottom: 16,
  },
  bottomContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  buttonContainer: {
  },
  button: {
    backgroundColor: '#1A1A1A',
    borderRadius: 20,
    padding: 10,
  },
  buttonText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoImage: {
    aspectRatio: 128 / 21,
  },
});

