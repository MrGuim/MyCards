/**
 * Screen brightness utility.
 */

import { useIsFocused } from '@react-navigation/core';
import * as Brightness from 'expo-brightness';
import { useCallback, useEffect, useState } from 'react';
import { AppState, AppStateStatus, Platform } from 'react-native';

/**
 * Set screen to max brightness when component is mounted and React Navigation screen is focused.
 *
 * NOTE: Can no longer use the system brightness methods on Android, but that
 * means permissions don't need to be requested: https://github.com/expo/expo/issues/22024
 */
export default function useFullBrightness(disabled: boolean = false) {
  const [originalBrightness, setOriginalBrightness] = useState<number | null>(
    null
  );
  const isFocused = useIsFocused();

  const maxBrightness = useCallback(async () => {
    if (originalBrightness !== null) return;
    try {
      const currentBrightness = await Brightness.getBrightnessAsync();
      setOriginalBrightness(currentBrightness);
      await Brightness.setBrightnessAsync(1);
    } catch {
      // ignore
    }
  }, [originalBrightness]);

  const resetBrightness = useCallback(async () => {
    if (originalBrightness === null) return;
    try {
      if (Platform.OS === 'android') {
        Brightness.restoreSystemBrightnessAsync();
      } else {
        Brightness.setBrightnessAsync(originalBrightness);
      }
    } catch {
      // ignore
    } finally {
      setOriginalBrightness(null);
    }
  }, [originalBrightness]);

  useEffect(() => {
    if (disabled) {
      if (originalBrightness !== null) resetBrightness();
      return;
    }

    if (isFocused) {
      maxBrightness();
    } else {
      resetBrightness();
    }

    return () => {
      resetBrightness();
    };
  }, [disabled, isFocused, maxBrightness, resetBrightness, originalBrightness]);

  useEffect(() => {
    const handleAppStateChange = (nextState: AppStateStatus) => {
      if (nextState !== 'active') {
        resetBrightness();
      } else {
        if (!disabled && isFocused) {
          maxBrightness();
        }
      }
    };

    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange
    );
    return () => {
      subscription.remove();
    };
  }, [disabled, isFocused, maxBrightness, resetBrightness]);
}
