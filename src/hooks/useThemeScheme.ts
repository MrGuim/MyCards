import { useColorScheme } from 'react-native';

import { ThemeScheme } from '../entities/Theme';
import { useUserStore } from '../store/user';

/**
 * Custom hook that determines the current theme scheme based on user preferences and system settings.
 *
 * @returns {Omit<ThemeScheme, "system">} The resolved theme scheme - either "light" or "dark".
 * If the user's theme preference is set to "system", it returns the device's color scheme,
 * defaulting to "dark" if the system color scheme is unavailable.
 * If the user has explicitly set "light" or "dark", returns that preference directly.
 */
const useThemeScheme = (): Omit<ThemeScheme, 'system'> => {
  const colorScheme = useColorScheme();
  const themeScheme = useUserStore((state) => state.theme);
  return themeScheme === 'system' ? (colorScheme ?? 'dark') : themeScheme;
};

export default useThemeScheme;
