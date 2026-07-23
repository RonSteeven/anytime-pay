declare module 'react-native-speedometer' {
  import { ComponentType } from 'react';
  import { ViewStyle, TextStyle } from 'react-native';

  interface SpeedometerLabel {
    name: string;
    labelColor: string;
    activeBarColor: string;
  }

  interface SpeedometerProps {
    value: number;
    size?: number;
    defaultValue?: number;
    minValue?: number;
    maxValue?: number;
    allowedDecimals?: number;
    easeDuration?: number;
    labels?: SpeedometerLabel[];
    needleImage?: any;
    wrapperStyle?: ViewStyle;
    outerCircleStyle?: ViewStyle;
    halfCircleStyle?: ViewStyle;
    imageWrapperStyle?: ViewStyle;
    imageStyle?: ViewStyle;
    innerCircleStyle?: ViewStyle;
    labelWrapperStyle?: ViewStyle;
    labelStyle?: TextStyle;
    labelNoteStyle?: TextStyle;
  }

  const RNSpeedometer: ComponentType<SpeedometerProps>;
  export default RNSpeedometer;
}

