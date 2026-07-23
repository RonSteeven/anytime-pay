import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface UpperRoundedLayoutProps {
  children: React.ReactNode;
  gradientHeight?: number;
  contentStyle?: ViewStyle;
}

const UpperRoundedLayout: React.FC<UpperRoundedLayoutProps> = ({
  children,
  gradientHeight = 160,
  contentStyle,
}) => {
  return (
    <View style={styles.container}>
      {/* Gradient Header */}
      <LinearGradient
        style={[styles.gradientHeader, { height: gradientHeight }]}
        colors={['#1A2B0C', '#000000']}
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 0 }}
      />

      {/* White Content Area */}
      <View style={[styles.contentContainer, contentStyle]}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  gradientHeader: {
    height: 160,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 35,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: '#FFFFFF',
    marginTop: -20,
  },
});

export default UpperRoundedLayout;

