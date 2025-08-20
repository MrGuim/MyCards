import { Image, ImageSource } from 'expo-image';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';

import { Theme } from '../../entities/Theme';
import useStyle from '../../hooks/useStyle';
import { Paragraph, Subheader } from '../text';

interface CardProviderProps {
  color: string;
  name: string;
  image: string | ImageSource | number | undefined;
  onPress?: () => void;
}

export default function CardProvider({
  color,
  name,
  image,
  onPress
}: CardProviderProps) {
  const styles = useStyle(createStyles);
  const { t } = useTranslation();

  return (
    <Pressable onPress={onPress}>
      <View style={styles.container}>
        <View style={styles.leftContainer}>
          <View
            style={[
              styles.imageContainer,
              {
                backgroundColor: color
              }
            ]}>
            <Image source={image} style={styles.image} contentFit="contain" />
          </View>
          <Subheader>{name}</Subheader>
        </View>
        <Paragraph style={styles.addCard}>{t('components.add_card')}</Paragraph>
      </View>
    </Pressable>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: theme.spacing.regular,
      gap: theme.spacing.small
    },
    leftContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.regular
    },
    imageContainer: {
      aspectRatio: 10 / 6,
      width: 80,
      padding: theme.spacing.small,
      justifyContent: 'center',
      borderRadius: theme.layout.rounded.small,
      alignItems: 'center'
    },
    image: {
      width: '100%',
      height: '100%'
    },
    addCard: {
      color: theme.color.primary
    }
  });
