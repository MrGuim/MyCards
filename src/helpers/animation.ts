import { Platform } from 'react-native';

type localGlobal = typeof global & Record<string, unknown>;

export function isReducedMotionEnabled() {
  return Platform.OS === 'web'
    ? typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
    : !!(global as localGlobal)._REANIMATED_IS_REDUCED_MOTION;
}
