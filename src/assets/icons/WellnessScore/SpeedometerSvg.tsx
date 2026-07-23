import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface SpeedometerSvgProps {
  width?: number;
  height?: number;
}

export const SpeedometerSvg: React.FC<SpeedometerSvgProps> = ({
  width = 163,
  height = 83,
}) => (
  <Svg width={width} height={height} viewBox="0 0 163 83" fill="none">
    <Path
      d="M139.129 24.3105C146.697 32.0178 152.7 41.1673 156.796 51.2373C160.892 61.3073 163 72.1003 163 83H140.383C139.862 66.6824 132.998 52.0134 122.24 41.5098L139.129 24.3105Z"
      fill="#8BFF9E"
    />
    <Path
      d="M81.5 0C103.115 2.62502e-07 123.845 8.74503 139.129 24.3105L122.24 41.5098C111.762 31.2791 97.5907 25.0001 81.9912 25C81.8274 25 81.6635 25.0015 81.5 25.0029V0Z"
      fill="#00AA1C"
    />
    <Path
      d="M81.5 25.0029C65.8459 25.1353 51.6596 31.5894 41.2432 42.002L23.8711 24.3105C39.1553 8.74503 59.8849 -3.7928e-10 81.5 0V25.0029Z"
      fill="#F59E0B"
    />
    <Path
      d="M41.2422 42.002C30.7713 52.4692 24.1119 66.9361 23.5996 83H0C1.88965e-06 60.9871 8.58692 39.8761 23.8711 24.3105L41.2422 42.002Z"
      fill="#D92B2B"
    />
  </Svg>
);

