import { StyleSheet } from 'react-native';

import { Typography } from '../entities/Theme';

export const typography: Typography = StyleSheet.create({
  title: {
    fontSize: 34,
    lineHeight: 41,
    fontWeight: 800
  },
  header: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: 700
  },
  subheader: {
    fontSize: 18,
    lineHeight: 26
  },
  headline: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: 600
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24
  },
  caption: {
    fontSize: 14,
    lineHeight: 20
  }
});
