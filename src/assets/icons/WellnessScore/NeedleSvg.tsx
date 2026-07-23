import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface NeedleSvgProps {
  width?: number;
  height?: number;
}

// Needle SVG component - points upward by default
export const NeedleSvg: React.FC<NeedleSvgProps> = ({
  width = 28,
  height = 78,
}) => (
  <Svg width={width} height={height} viewBox="0 0 28 78" fill="none">
    {/* Circle base */}
    <Path
      d="M28 63.4093C28 71.1413 21.732 77.4093 14 77.4093C6.26801 77.4093 0 71.1413 0 63.4093C0 55.6773 6.26801 49.4093 14 49.4093C21.732 49.4093 28 55.6773 28 63.4093Z"
      fill="#1E1F24"
    />
    {/* Needle pointer */}
    <Path
      d="M20.8842 52.305L15.4945 0.895737C15.3693 -0.298573 13.6307 -0.298582 13.5055 0.895728L8.11577 52.305C8.05388 52.8953 8.51679 53.4093 9.11032 53.4093H19.8897C20.4832 53.4093 20.9461 52.8953 20.8842 52.305Z"
      fill="#1E1F24"
    />
  </Svg>
);

