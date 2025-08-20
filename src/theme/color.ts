/**
 * The color used in the application.
 */

import { CommonColor, ThemedColor } from '../entities/Theme';

export const sharedColor: CommonColor = {
  white: '#FFFFFF',
  black: '#000000'
};

export const darkColor: ThemedColor = {
  ...sharedColor,
  primary: 'hsl(71, 74%, 52%)',

  content: {
    default: '#F2F3F2',
    secondary: '#C1C2BD'
  },

  background: {
    dark: 'hsl(71, 4%, 5%)',
    default: '#000000',
    light: 'hsl(71, 4%, 10%)'
  },

  border: {
    default: '#343432'
  }
};

export const lightColor: ThemedColor = {
  ...sharedColor,
  primary: 'hsl(71, 74%, 45%)',

  content: {
    default: '#0D0D0C',
    secondary: '#41423D'
  },

  background: {
    dark: 'hsl(71, 4%, 95%)',
    default: '#FFFFFF',
    light: 'hsl(71, 4%, 90%)'
  },

  border: {
    default: '#CDCDCB'
  }
};
