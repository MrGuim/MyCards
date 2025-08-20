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
import { useTheme } from '../hooks/useTheme';
import { useUserStore } from '../store/user';

export default function ThemeScreen() {
  const styles = useStyle(createStyles);
  const { setTheme } = useTheme();
  const { t } = useTranslation();
  const { bottom } = useSafeAreaInsets();
  const userTheme = useUserStore((state) => state.theme);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <BackHeader title={t('screens.settings.theme.title')} />
      <ScrollView
        contentContainerStyle={[styles.scrollView, { paddingBottom: bottom }]}>
        <View style={styles.box}>
          <ListRadioItem
            label={t('screens.settings.theme.system')}
            selected={userTheme === 'system'}
            onSelect={() => setTheme('system')}
          />
          <ListRadioItem
            label={t('screens.settings.theme.light')}
            selected={userTheme === 'light'}
            onSelect={() => setTheme('light')}
          />
          <ListRadioItem
            label={t('screens.settings.theme.dark')}
            selected={userTheme === 'dark'}
            onSelect={() => setTheme('dark')}
            last
          />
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
