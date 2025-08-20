import * as i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

import { useUserStore } from '../store/user';
import { defaultLanguage, resources } from './locales';

const languageDetector: i18next.LanguageDetectorAsyncModule = {
  type: 'languageDetector',
  async: true,
  detect: (cb) => cb(useUserStore.getState().languageCode),
  init: () => {},
  cacheUserLanguage: () => {}
};

i18next
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    partialBundledLanguages: true,
    fallbackLng: defaultLanguage,
    compatibilityJSON: 'v4',
    resources,
    debug: false,
    react: {
      useSuspense: false,
      bindI18nStore: 'added'
    },
    interpolation: {
      escapeValue: false // react already safes from xss => https://www.i18next.com/translation-function/interpolation#unescape
    }
  });

export const translations: { [key: string]: string } = {
  en: i18next.t(`screens.settings.language.en`),
  fr: i18next.t(`screens.settings.language.fr`)
};
