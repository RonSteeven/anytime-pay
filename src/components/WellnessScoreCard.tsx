import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { SpeedometerSvg, NeedleSvg } from '../assets/icons/WellnessScore';

interface WellnessScoreCardProps {
  score: number; // 0-100
  isLoading?: boolean;
}

export const WellnessScoreCard: React.FC<WellnessScoreCardProps> = ({ score, isLoading = false }) => {
  // Clamp score between 0 and 100
  const clampedScore = Math.max(0, Math.min(100, score));

  // Calculate rotation angle for the needle
  // The needle SVG now points UP by default (0 degrees = up)
  // At 0 score: needle points left (-90deg)
  // At 50 score: needle points up (0deg)
  // At 100 score: needle points right (+90deg)
  // So: rotation = -90 + (score/100) * 180
  const needleRotation = -90 + (clampedScore / 100) * 180;

  return (
    <View
      style={styles.card}
      accessible={true}
      accessibilityRole="summary"
      accessibilityLabel={isLoading
        ? 'Loading wellness score'
        : `Monthly Wellness Score: ${clampedScore} out of 100`}
    >
      <Text style={styles.title} accessibilityRole="header">Monthly Wellness Score</Text>

      {isLoading ? (
        <View
          style={styles.loadingContainer}
          accessible={true}
          accessibilityRole="progressbar"
          accessibilityLabel="Loading wellness score"
        >
          <ActivityIndicator size="large" color="#85BF3F" accessibilityLabel="Loading" />
          <Text style={styles.loadingText}>Loading</Text>
        </View>
      ) : (
        <>
          <View
            style={styles.gaugeContainer}
            accessible={true}
            accessibilityRole="image"
            accessibilityLabel={`Wellness gauge showing score of ${clampedScore}`}
          >
            {/* Speedometer background */}
            <SpeedometerSvg width={200} height={102} />

            {/* Needle - rotates like a clock hand from its base circle */}
            <View style={styles.needleContainer}>
              <View
                style={[
                  styles.needleWrapper,
                  {
                    transform: [{ rotate: `${needleRotation}deg` }],
                    // Rotate from the circle center at the bottom of the needle
                    // Circle center is at y ≈ 63.4 out of 78 total height (81%)
                    transformOrigin: '50% 81%',
                  },
                ]}
              >
                <NeedleSvg width={28} height={78} />
              </View>
            </View>
          </View>

          {/* Score Display - below the gauge */}
          <Text style={styles.scoreText} accessibilityLabel={`Score: ${clampedScore}`}>{clampedScore}</Text>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E7E8EC',
    padding: 20,
	  shadowColor: '#000000',
	  shadowOffset: { width: 0, height: 2 },
	  shadowOpacity: 0.54,
	  shadowRadius: 5.5,
    elevation: 5,
    alignItems: 'center',
    height: 'auto',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 10,
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#666666',
  },
  gaugeContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  needleContainer: {
    position: 'absolute',
    // Position so the needle's circle center is at the gauge center
    // Needle is 28x78, circle center is at (14, 63.4)
    // Gauge is 200px wide, center is at 100px
    // We need to position the needle so its circle center (at 81% of height) aligns with gauge center
    bottom: 50,
    left: 100, // Center of 200px wide gauge
    marginLeft: -14, // Half of needle width (28/2) to center horizontally
    marginBottom: -63, // Offset so circle center (at y=63) aligns with gauge bottom center
  },
  needleWrapper: {
    // Rotation happens via transformOrigin in the component
  },
  scoreText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000000',
    marginTop: 15,
  },
});

