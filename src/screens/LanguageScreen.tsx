import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import {
  SafeAreaView,
  useSafeAreaInsets
} from 'react-native-safe-area-context';

import BackHeader from '../components/header/BackHeader';
import ListRadioItem from '../components/list/ListRadioItem';
import { Theme } from '../entities/Theme';
import useStyle from '../hooks/useStyle';
import { useUserStore } from '../store/user';
import { translations } from '../translation';
import { Language } from '../types/translation';

export default function LanguageScreen() {
  const styles = useStyle(createStyles);
  const { t, i18n } = useTranslation();
  const { bottom } = useSafeAreaInsets();

  const handleLanguageUpdate = useCallback(
    (lang: Language) => {
      useUserStore.setState({
        languageCode: lang
      });
      i18n.changeLanguage(lang);
    },
    [i18n]
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <BackHeader title={t('screens.settings.language.title')} />
      <ScrollView
        contentContainerStyle={[styles.scrollView, { paddingBottom: bottom }]}>
        <View style={styles.box}>
          {Object.keys(translations).map((languageCode) => (
            <ListRadioItem
              key={languageCode}
              label={translations[languageCode]}
              selected={i18n.language === languageCode}
              onSelect={() => handleLanguageUpdate(languageCode as Language)}
              last={languageCode === Object.keys(translations).slice(-1)[0]}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1
    },
    scrollView: {
      paddingHorizontal: theme.spacing.regular,
      gap: theme.spacing.regular
    },
    box: {
      backgroundColor: theme.color.background.dark,
      borderRadius: theme.layout.rounded.regular,
      paddingHorizontal: theme.spacing.regular,
      paddingVertical: theme.spacing.small,
      gap: theme.spacing.small
    }
  });
