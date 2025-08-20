import { StyleProp, useWindowDimensions, ViewStyle } from 'react-native';

/**
 * Custom hook that provides tablet-optimized layout styling.
 *
 * Calculates horizontal padding to center content on tablet screens by limiting
 * the maximum content width to 480px and adding equal padding on both sides.
 *
 * @returns An object containing the computed style with horizontal padding
 * @returns style - StyleProp<ViewStyle> object with paddingHorizontal property
 *
 */
export function useTabletLayout(): {
  style: StyleProp<ViewStyle>;
} {
  const { width } = useWindowDimensions();

  const style: StyleProp<ViewStyle> = {
    paddingHorizontal: (width - Math.min(width, 480)) / 2
  };

  return {
    style
  };
}
