import { getLocales } from 'expo-localization';
import DeviceInfo from 'react-native-device-info';

import { ThemeScheme } from '../entities/Theme';
import { defaultLanguage } from '../translation/locales';
import { Language } from '../types/translation';
import { ActionsCreator, createStore } from './store';

type HapticStyle = 'all' | 'none';

type UserStoreActions = {
  reset: () => void;
};

export type UserStore = {
  languageCode: Language;
  theme: ThemeScheme;
  deviceId: string;
  hapticStyle: HapticStyle;
};

const DEFAULT_STATE: UserStore = {
  languageCode: getLocales()[0].languageCode || defaultLanguage,
  theme: 'system',
  deviceId: DeviceInfo.getUniqueIdSync(),
  hapticStyle: 'all'
};

const actions: ActionsCreator<UserStore, UserStoreActions> = (set, get) => ({
  reset: () => set(() => DEFAULT_STATE)
});

export const useUserStore = createStore(DEFAULT_STATE, actions, {
  storage: 'user-store'
});
