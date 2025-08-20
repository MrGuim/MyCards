import { Image, ImageSource } from 'expo-image';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';

import { Theme } from '../../entities/Theme';
import useStyle from '../../hooks/useStyle';
import { useTheme } from '../../hooks/useTheme';
import { Header } from '../text';

interface CardProps {
  color: string;
  title?: string;
  image?: string | ImageSource | number | undefined;
  onPress?: () => void;
}

export default function Card({ color, title, image, onPress }: CardProps) {
  const styles = useStyle(createStyles);
  const { theme } = useTheme();
  const { width } = useWindowDimensions();

  if (!image && !title) {
    console.error('Card component requires either an image or a title.');
    return null;
  }

  return (
    <Pressable onPress={onPress}>
      <View
        style={[
          styles.container,
          {
            backgroundColor: color,
            width: (width - theme.spacing.regular * 3) / 2
          }
        ]}>
        {image ? (
          <Image source={image} style={styles.image} contentFit="contain" />
        ) : (
          <Header>{title}</Header>
        )}
      </View>
    </Pressable>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      aspectRatio: 10 / 6,
      padding: theme.spacing.large,
      justifyContent: 'center',
      borderRadius: theme.layout.rounded.regular,
      alignItems: 'center'
    },
    image: {
      width: '100%',
      height: '100%'
    }
  });
