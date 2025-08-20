import { StaticScreenProps } from '@react-navigation/native';
import { Image } from 'expo-image';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Header, Paragraph } from '../components/text';
import { Theme } from '../entities/Theme';
import useStyle from '../hooks/useStyle';
import { useTheme } from '../hooks/useTheme';
import { useCardStore } from '../store/card';

type CardDetailsScreenProps = StaticScreenProps<{
  cardId: string;
}>;

const AnimatedImage = Animated.createAnimatedComponent(Image);

export default function CardDetailsScreen({ route }: CardDetailsScreenProps) {
  const { cardId } = route.params;
  const style = useStyle(createStyles);
  const card = useCardStore((state) => state.cards[cardId]);
  const { width } = useWindowDimensions();
  const { theme } = useTheme();

  return (
    <View style={style.container}>
      <View
        style={[
          style.cardContainer,
          {
            backgroundColor: card.color,
            width: width - theme.spacing.regular * 2
          }
        ]}>
        {card.image ? (
          <AnimatedImage
            source={card.image}
            style={style.image}
            contentFit="contain"
            sharedTransitionTag="image"
          />
        ) : (
          <Header>{card.title}</Header>
        )}
      </View>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.color.background.dark,
      paddingVertical: theme.spacing.large,
      flex: 1
    },
    cardContainer: {},
    image: {
      width: 250,
      aspectRatio: 1
    }
  });
