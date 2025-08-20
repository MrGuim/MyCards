declare module '*.svg' {
  import React from 'react';
  import { SvgProps } from 'react-native-svg';
  const content: React.FC<Omit<SvgProps, 'fill'>>;
  export default content;
}
