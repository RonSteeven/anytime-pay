import React from 'react';
import { ViewStyle } from 'react-native';
import Svg, { Circle, Path, Defs, LinearGradient, Stop, G } from 'react-native-svg';

interface GoldCoinProps {
  size?: number;
  style?: ViewStyle;
}

const GoldCoin: React.FC<GoldCoinProps> = ({ size = 120, style }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120" style={style}>
      <Defs>
        <LinearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#F7DC6F" />
          <Stop offset="25%" stopColor="#D4AC0D" />
          <Stop offset="50%" stopColor="#B7950B" />
          <Stop offset="75%" stopColor="#D4AC0D" />
          <Stop offset="100%" stopColor="#9A7B0A" />
        </LinearGradient>
        <LinearGradient id="goldHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#FEF9E7" stopOpacity="0.6" />
          <Stop offset="100%" stopColor="#F7DC6F" stopOpacity="0" />
        </LinearGradient>
        <LinearGradient id="goldShadow" x1="0%" y1="100%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor="#7D6608" />
          <Stop offset="100%" stopColor="#B7950B" stopOpacity="0" />
        </LinearGradient>
      </Defs>
      
      {/* Main coin body */}
      <Circle cx="60" cy="60" r="55" fill="url(#goldGradient)" />
      
      {/* Outer ring */}
      <Circle cx="60" cy="60" r="55" fill="none" stroke="#9A7B0A" strokeWidth="2" />
      <Circle cx="60" cy="60" r="50" fill="none" stroke="#B7950B" strokeWidth="1" />
      
      {/* Highlight */}
      <Circle cx="45" cy="45" r="30" fill="url(#goldHighlight)" />
      
      {/* Shadow */}
      <Circle cx="75" cy="75" r="35" fill="url(#goldShadow)" />
      
      {/* Inner design - diamond/square shape rotated */}
      <G transform="translate(60, 60) rotate(45)">
        <Path
          d="M-18 -18 L18 -18 L18 18 L-18 18 Z"
          fill="none"
          stroke="#9A7B0A"
          strokeWidth="3"
        />
        <Path
          d="M-12 -12 L12 -12 L12 12 L-12 12 Z"
          fill="none"
          stroke="#B7950B"
          strokeWidth="2"
        />
      </G>
      
      {/* Center emblem - V shape */}
      <Path
        d="M50 45 L60 65 L70 45"
        fill="none"
        stroke="#7D6608"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default GoldCoin;

