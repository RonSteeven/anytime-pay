import React from 'react';
import Svg, { Path } from 'react-native-svg';

export const TransactionsIcon: React.FC = () => (
  <Svg width={30} height={30} viewBox="0 0 30 30" fill="none">
    <Path
      d="M2.5 8.75H25M20 2.5L26.25 8.75L20 15M27.5 21.25H5M10 15L3.75 21.25L10 27.5"
      stroke="#C5EC9F"
      strokeWidth={2}
      strokeLinecap="round"
    />
  </Svg>
);

