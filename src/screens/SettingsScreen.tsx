import { useNavigation } from '@react-navigation/native';
import * as Linking from 'expo-linking';
import { openBrowserAsync } from 'expo-web-browser';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets
} from 'react-native-safe-area-context';

import EmailIcon from '../assets/icons/Email.svg';
import LanguageIcon from '../assets/icons/Language.svg';
import MoonIcon from '../assets/icons/Moon.svg';
import ShieldIcon from '../assets/icons/Shield.svg';
import TrashIcon from '../assets/icons/Trash.svg';
import BackHeader from '../components/header/BackHeader';
import ListSectionItem from '../components/list/ListSectionItem';
import { Caption, Headline, Paragraph } from '../components/text';
import { Theme } from '../entities/Theme';
import useResetApp from '../hooks/useResetApp';
import useStyle from '../hooks/useStyle';
import useVersion from '../hooks/useVersion';
import { useUserStore } from '../store/user';
import { translations } from '../translation';

export default function SettingsScreen() {
  const styles = useStyle(createStyles);
  const { t, i18n } = useTranslation();
  const navigation = useNavigation();
  const userTheme = useUserStore((state) => state.theme);
  const version = useVersion();
  const reset = useResetApp();
  const { bottom } = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <BackHeader title={t('navigation.settings')} />
      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.contentContainer,
          {
            paddingBottom: bottom
          }
        ]}>
        <View style={styles.box}>
          <Headline>{t('screens.settings.preferences.title')}</Headline>
          <Caption style={styles.caption}>
            {t('screens.settings.preferences.description')}
          </Caption>
          <ListSectionItem
            Icon={LanguageIcon}
            label={t('screens.settings.language.title')}
            value={translations[i18n.language]}
            onPress={() => navigation.navigate('Language')}
          />
          <ListSectionItem
            Icon={MoonIcon}
            label={t('screens.settings.theme.title')}
            value={t(`screens.settings.theme.${userTheme}`)}
            onPress={() => navigation.navigate('Theme')}
            last
          />
        </View>

        <View style={styles.box}>
          <Headline>{t('screens.settings.support.title')}</Headline>
          <Caption style={styles.caption}>
            {t('screens.settings.support.description')}
          </Caption>
          <ListSectionItem
            Icon={EmailIcon}
            label={t('screens.settings.support.contact')}
            onPress={() => Linking.openURL(`mailto:contact@acolit.dev`)}
            last
          />
        </View>

        <View style={styles.box}>
          <Headline>{t('screens.settings.legal.title')}</Headline>
          <Caption style={styles.caption}>
            {t('screens.settings.legal.description')}
          </Caption>
          <ListSectionItem
            Icon={ShieldIcon}
            label={t('screens.settings.legal.privacy')}
            onPress={() =>
              openBrowserAsync(
                'https://github.com/MrGuim/Acolit/blob/master/docs/legal/Privacy.md'
              )
            }
            last
          />
        </View>

        {__DEV__ ? (
          <View style={styles.box}>
            <Headline>{t('screens.settings.dev.title')}</Headline>
            <Caption style={styles.caption}>
              {t('screens.settings.dev.description')}
            </Caption>
            <ListSectionItem
              Icon={TrashIcon}
              label={t('screens.settings.dev.reset_app')}
              onPress={reset}
              last
            />
          </View>
        ) : undefined}
        <View style={styles.version}>
          <Paragraph>{t('screens.settings.version')}</Paragraph>
          <Paragraph>{version}</Paragraph>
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
    contentContainer: {
      paddingHorizontal: theme.spacing.regular,
      gap: theme.spacing.regular
    },
    caption: {
      marginTop: theme.spacing.tiny,
      marginBottom: theme.spacing.small,
      color: theme.color.content.secondary
    },
    box: {
      backgroundColor: theme.color.background.dark,
      borderRadius: theme.layout.rounded.regular,
      padding: theme.spacing.regular,
      paddingBottom: theme.spacing.small
    },
    version: {
      alignItems: 'center',
      marginTop: theme.spacing.regular,
      marginHorizontal: theme.spacing.regular
    }
  });
