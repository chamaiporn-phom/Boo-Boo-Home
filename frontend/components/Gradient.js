import React from 'react';
import Svg, { Defs, LinearGradient, Stop, Rect } from 'react-native-svg';

const GradientBackground = () => (
  <Svg height="100%" width="100%" style={{ position: 'absolute' }}>
    <Defs>
      <LinearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
        <Stop offset="0%" stopColor="#B8DFF8" stopOpacity="1" />
        <Stop offset="100%" stopColor="#98B9ED" stopOpacity="1" />
      </LinearGradient>
    </Defs>
    <Rect x="0" y="0" width="100%" height="100%" fill="url(#gradient1)" />
  </Svg>
);

export default GradientBackground;
