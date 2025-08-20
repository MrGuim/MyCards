import { useNavigation } from '@react-navigation/native';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import {
  SafeAreaView,
  useSafeAreaInsets
} from 'react-native-safe-area-context';

import GearIcon from '../assets/icons/Gear.svg';
import PlusCircleIcon from '../assets/icons/PlusCircle.svg';
import PressableIcon from '../components/button/PressableIcon';
import Card from '../components/card/Card';
import LargeHeader from '../components/header/LargeHeader';
import CardSheet from '../components/sheet/CardSheet';
import { Theme } from '../entities/Theme';
import useCards from '../hooks/useCards';
import useStyle from '../hooks/useStyle';
import { useTheme } from '../hooks/useTheme';

export default function CardsScreen() {
  const cards = useCards();
  const styles = useStyle(createStyles);
  const { t } = useTranslation();
  const { theme } = useTheme();
  const navigation = useNavigation();
  const { bottom } = useSafeAreaInsets();
  const scrollableRef = useRef<FlatList>(null);
  const cardSheetRef = useRef<CardSheet>(null);

  return (
    <>
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <LargeHeader
          title={t('screens.cards.title')}
          rightComponent={
            <View style={styles.iconsContainer}>
              <PressableIcon
                icon={GearIcon}
                size={theme.layout.icon.large}
                color={theme.color.primary}
                onPress={() => navigation.navigate('Settings')}
              />
              <PressableIcon
                icon={PlusCircleIcon}
                size={theme.layout.icon.large}
                color={theme.color.primary}
                onPress={() => navigation.navigate('AddCard')}
              />
            </View>
          }
        />
        <FlatList
          ref={scrollableRef}
          style={styles.container}
          contentContainerStyle={[
            styles.contentContainer,
            { paddingBottom: bottom }
          ]}
          data={cards}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          renderItem={({ item }) => (
            <Card
              title={item.title}
              color={item.color}
              image={item.image}
              onPress={() => cardSheetRef.current?.open(item)}
            />
          )}
          keyExtractor={(item) => item.id}
        />
      </SafeAreaView>
      <CardSheet ref={cardSheetRef} />
    </>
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
    columnWrapper: {
      justifyContent: 'space-between'
    },
    iconsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.regular
    }
  });
