import React from 'react';
import { ViewStyle } from 'react-native';
import Svg, { Circle, Path, Defs, LinearGradient, Stop, G } from 'react-native-svg';

interface SilverCoinProps {
  size?: number;
  style?: ViewStyle;
}

const SilverCoin: React.FC<SilverCoinProps> = ({ size = 120, style }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120" style={style}>
      <Defs>
        <LinearGradient id="silverGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#E8E8E8" />
          <Stop offset="25%" stopColor="#C0C0C0" />
          <Stop offset="50%" stopColor="#A8A8A8" />
          <Stop offset="75%" stopColor="#C0C0C0" />
          <Stop offset="100%" stopColor="#808080" />
        </LinearGradient>
        <LinearGradient id="silverHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.7" />
          <Stop offset="100%" stopColor="#E8E8E8" stopOpacity="0" />
        </LinearGradient>
        <LinearGradient id="silverShadow" x1="0%" y1="100%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor="#606060" />
          <Stop offset="100%" stopColor="#A8A8A8" stopOpacity="0" />
        </LinearGradient>
      </Defs>
      
      {/* Main coin body */}
      <Circle cx="60" cy="60" r="55" fill="url(#silverGradient)" />
      
      {/* Outer ring */}
      <Circle cx="60" cy="60" r="55" fill="none" stroke="#909090" strokeWidth="2" />
      <Circle cx="60" cy="60" r="50" fill="none" stroke="#A8A8A8" strokeWidth="1" />
      
      {/* Highlight */}
      <Circle cx="45" cy="45" r="30" fill="url(#silverHighlight)" />
      
      {/* Shadow */}
      <Circle cx="75" cy="75" r="35" fill="url(#silverShadow)" />
      
      {/* Inner design - diamond/square shape rotated */}
      <G transform="translate(60, 60) rotate(45)">
        <Path
          d="M-18 -18 L18 -18 L18 18 L-18 18 Z"
          fill="none"
          stroke="#808080"
          strokeWidth="3"
        />
        <Path
          d="M-12 -12 L12 -12 L12 12 L-12 12 Z"
          fill="none"
          stroke="#909090"
          strokeWidth="2"
        />
      </G>
      
      {/* Center emblem - V shape */}
      <Path
        d="M50 45 L60 65 L70 45"
        fill="none"
        stroke="#707070"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default SilverCoin;

