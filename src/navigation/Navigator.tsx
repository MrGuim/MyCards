import { createStackNavigator } from '@react-navigation/stack';

import AddCardScreen from '../screens/AddCardScreen';
import CardsScreen from '../screens/CardsScreen';
import LanguageScreen from '../screens/LanguageScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ThemeScreen from '../screens/ThemeScreen';

export const RootStack = createStackNavigator({
  screenOptions: {
    headerShown: false
  },
  groups: {
    Main: {
      screens: {
        Cards: {
          screen: CardsScreen
        },
        AddCard: {
          screen: AddCardScreen
        }
      }
    },
    Settings: {
      screens: {
        Settings: {
          screen: SettingsScreen
        },
        Language: {
          screen: LanguageScreen
        },
        Theme: {
          screen: ThemeScreen
        }
      }
    }
  }
});
