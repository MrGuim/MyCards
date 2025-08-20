import Constants from 'expo-constants';
import { Linking, Platform } from 'react-native';

export const openAppSettings = () => {
  if (Platform.OS === 'ios') {
    return Linking.openURL('app-settings:');
  }

  const packageName = Constants?.expoConfig?.android?.package ?? '';
  return Linking.sendIntent('android.settings.APP_NOTIFICATION_SETTINGS', [
    {
      key: 'android.provider.extra.APP_PACKAGE',
      value: packageName
    }
  ]);
};
