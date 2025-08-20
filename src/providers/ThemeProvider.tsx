import * as SystemUI from 'expo-system-ui';
import {
  createContext,
  memo,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState
} from 'react';

import { Theme, ThemeScheme } from '../entities/Theme';
import useThemeScheme from '../hooks/useThemeScheme';
import { useUserStore } from '../store/user';
import { darkTheme, lightTheme } from '../theme';

interface ProvidedValue {
  theme: Theme;
  setTheme: (colorScheme: ThemeScheme) => void;
}

export const ThemeContext = createContext<ProvidedValue>({
  theme: lightTheme,
  setTheme: () => {}
});

const selectTheme = (themeName: Omit<ThemeScheme, 'system'>): Theme => {
  switch (themeName) {
    case 'light':
      SystemUI.setBackgroundColorAsync(lightTheme.color.background);
      return lightTheme;
    case 'dark':
    default:
      SystemUI.setBackgroundColorAsync(darkTheme.color.background);
      return darkTheme;
  }
};

type ThemeProviderProps = {
  children: ReactNode;
};

const ThemeProvider = (props: ThemeProviderProps) => {
  const themeScheme = useThemeScheme();
  const [theme, setTheme] = useState(selectTheme(themeScheme));

  const setThemeCallback = useCallback((scheme: ThemeScheme) => {
    useUserStore.setState({ theme: scheme });
  }, []);

  useEffect(() => {
    setTheme(selectTheme(themeScheme));
  }, [themeScheme]);

  const context = useMemo(() => {
    return {
      theme,
      setTheme: setThemeCallback
    };
  }, [theme, setThemeCallback]);

  return (
    <ThemeContext.Provider value={context}>
      {props.children}
    </ThemeContext.Provider>
  );
};

export default memo(ThemeProvider);
