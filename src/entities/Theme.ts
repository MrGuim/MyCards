/**
 * Interfaces for the theme context
 */
import { TextStyle } from 'react-native';

export interface CommonColor {
  white: string;
  black: string;
}

export interface ThemedColor extends CommonColor {
  primary: string;

  content: {
    default: string;
    secondary: string;
  };

  background: {
    dark: string;
    default: string;
    light: string;
  };

  border: {
    default: string;
  };
}

export interface Spacing {
  none: number;
  tiny: number;
  small: number;
  regular: number;
  medium: number;
  large: number;
  huge: number;
}

export interface Typography {
  caption: TextStyle;
  paragraph: TextStyle;
  headline: TextStyle;
  subheader: TextStyle;
  header: TextStyle;
  title: TextStyle;
}

export interface Layout {
  rounded: {
    small: number;
    regular: number;
    large: number;
    full: number;
  };
  icon: {
    tiny: number;
    small: number;
    regular: number;
    large: number;
  };
  hitSlop: number;
  card: {
    height: number;
    aspectRatio: number;
  };
}

export type ThemeScheme = 'dark' | 'light' | 'system';

export interface Theme {
  scheme: Exclude<ThemeScheme, 'system'>;
  color: ThemedColor;
  spacing: Spacing;
  typography: Typography;
  layout: Layout;
}
