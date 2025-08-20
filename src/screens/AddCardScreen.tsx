import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import { FlatList, Pressable } from 'react-native-gesture-handler';
import {
  SafeAreaView,
  useSafeAreaInsets
} from 'react-native-safe-area-context';

import CardProviderItem from '../components/card/CardProvider';
import BackHeader from '../components/header/BackHeader';
import SearchBar from '../components/search/Search';
import AddCardSheet from '../components/sheet/AddCardSheet';
import { Paragraph } from '../components/text';
import { CardProvider } from '../entities/Cards';
import { Theme } from '../entities/Theme';
import useCardProviders from '../hooks/useCardProviders';
import useCountry from '../hooks/useCountry';
import useStyle from '../hooks/useStyle';
import { useTheme } from '../hooks/useTheme';

export default function AddCardScreen() {
  const styles = useStyle(createStyles);
  const { theme } = useTheme();
  const { bottom } = useSafeAreaInsets();
  const { t } = useTranslation();
  const cardProviders = useCardProviders();
  const countryCode = useCountry();
  const bottomSheetRef = useRef<AddCardSheet>(null);
  const [value, setValue] = useState<string>('');
  const [searchResults, setSearchResults] = useState<CardProvider[]>([]);

  const handleValueChange = useCallback(
    (text: string) => {
      setValue(text);
      setSearchResults(
        cardProviders.filter((provider) =>
          provider.name.toLowerCase().includes(text.toLowerCase())
        )
      );
    },
    [cardProviders]
  );

  useEffect(() => {
    if (value.length > 0) {
      return;
    }

    if (countryCode) {
      setSearchResults(
        cardProviders.filter((provider) =>
          provider.countries.includes(countryCode)
        )
      );
    }
  }, [countryCode, cardProviders, value.length]);

  return (
    <>
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <BackHeader
          title={t('screens.add_card.title')}
          rightComponent={
            <Pressable>
              <Paragraph style={styles.custom}>
                {t('screens.add_card.custom')}
              </Paragraph>
            </Pressable>
          }
        />
        <SearchBar
          value={value}
          onValueChange={handleValueChange}
          style={styles.searchBar}
        />
        <FlatList
          data={searchResults}
          contentContainerStyle={[
            { paddingBottom: bottom + theme.spacing.regular },
            styles.contentContainer
          ]}
          renderItem={({ item }) => (
            <CardProviderItem
              color={item.color}
              name={item.name}
              image={item.image}
              onPress={() => bottomSheetRef.current?.open(item)}
            />
          )}
          keyExtractor={(item) => item.id}
        />
      </SafeAreaView>
      <AddCardSheet ref={bottomSheetRef} />
    </>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1
    },
    searchBar: {
      marginBottom: theme.spacing.regular
    },
    contentContainer: {
      gap: theme.spacing.small
    },
    custom: {
      color: theme.color.primary
    }
  });
