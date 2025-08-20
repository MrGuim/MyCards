import {
  createStaticNavigation,
  DarkTheme,
  DefaultTheme,
  LinkingOptions,
  Theme
} from '@react-navigation/native';
import * as Linking from 'expo-linking';

import { useTheme } from '../hooks/useTheme';
import { RootStack } from './Navigator';

interface Props {
  onReady?: () => Promise<void> | void;
}

const StaticNavigation = createStaticNavigation(RootStack);

const Navigation = ({ onReady }: Props) => {
  const { theme } = useTheme();
  const defaulTheme: Theme = {
    ...(theme.scheme === 'dark' ? DarkTheme : DefaultTheme),
    colors: {
      ...DefaultTheme.colors,
      background: theme.color.background.default,
      card: theme.color.background.default,
      primary: theme.color.primary,
      notification: theme.color.primary,
      border: theme.color.border.default,
      text: theme.color.content.default
    }
  };

  const linking: LinkingOptions<ReactNavigation.RootParamList> = {
    prefixes: [Linking.createURL('/')]
  };

  return (
    <StaticNavigation theme={defaulTheme} linking={linking} onReady={onReady} />
  );
};

export default Navigation;
