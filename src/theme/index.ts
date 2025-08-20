import { Theme } from '../entities/Theme';
import { darkColor, lightColor } from './color';
import { layout } from './layout';
import { spacing } from './spacing';
import { typography } from './typography';

export const darkTheme: Theme = {
  scheme: 'dark',
  color: darkColor,
  spacing,
  typography,
  layout
};

export const lightTheme: Theme = {
  scheme: 'light',
  color: lightColor,
  spacing,
  typography,
  layout
};
