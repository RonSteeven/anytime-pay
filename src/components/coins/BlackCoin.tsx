import React from 'react';
import { ViewStyle } from 'react-native';
import Svg, { Circle, Path, Defs, LinearGradient, Stop, G } from 'react-native-svg';

interface BlackCoinProps {
  size?: number;
  style?: ViewStyle;
}

const BlackCoin: React.FC<BlackCoinProps> = ({ size = 120, style }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120" style={style}>
      <Defs>
        <LinearGradient id="blackGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#4A4A4A" />
          <Stop offset="25%" stopColor="#2D2D2D" />
          <Stop offset="50%" stopColor="#1A1A1A" />
          <Stop offset="75%" stopColor="#2D2D2D" />
          <Stop offset="100%" stopColor="#0D0D0D" />
        </LinearGradient>
        <LinearGradient id="blackHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#6B6B6B" stopOpacity="0.5" />
          <Stop offset="100%" stopColor="#4A4A4A" stopOpacity="0" />
        </LinearGradient>
        <LinearGradient id="blackShadow" x1="0%" y1="100%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor="#000000" />
          <Stop offset="100%" stopColor="#1A1A1A" stopOpacity="0" />
        </LinearGradient>
      </Defs>
      
      {/* Main coin body */}
      <Circle cx="60" cy="60" r="55" fill="url(#blackGradient)" />
      
      {/* Outer ring */}
      <Circle cx="60" cy="60" r="55" fill="none" stroke="#3D3D3D" strokeWidth="2" />
      <Circle cx="60" cy="60" r="50" fill="none" stroke="#4A4A4A" strokeWidth="1" />
      
      {/* Highlight */}
      <Circle cx="45" cy="45" r="30" fill="url(#blackHighlight)" />
      
      {/* Shadow */}
      <Circle cx="75" cy="75" r="35" fill="url(#blackShadow)" />
      
      {/* Inner design - diamond/square shape rotated */}
      <G transform="translate(60, 60) rotate(45)">
        <Path
          d="M-18 -18 L18 -18 L18 18 L-18 18 Z"
          fill="none"
          stroke="#4A4A4A"
          strokeWidth="3"
        />
        <Path
          d="M-12 -12 L12 -12 L12 12 L-12 12 Z"
          fill="none"
          stroke="#5A5A5A"
          strokeWidth="2"
        />
      </G>
      
      {/* Center emblem - V shape */}
      <Path
        d="M50 45 L60 65 L70 45"
        fill="none"
        stroke="#5A5A5A"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default BlackCoin;

