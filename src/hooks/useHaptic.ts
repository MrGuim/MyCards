import * as Haptics from 'expo-haptics';

import { useUserStore } from '../store/user';

const useHaptic = (
  style: Haptics.ImpactFeedbackStyle = Haptics.ImpactFeedbackStyle.Light
): (() => void) => {
  const hapticStyle = useUserStore((state) => state.hapticStyle);

  if (hapticStyle === 'all') {
    return () => Haptics.impactAsync(style);
  }

  return () => null;
};

export default useHaptic;
