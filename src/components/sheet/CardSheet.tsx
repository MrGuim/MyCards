import { Image } from 'expo-image';
import {
  ForwardedRef,
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState
} from 'react';
import { StyleSheet, View } from 'react-native';

import { Card } from '../../entities/Cards';
import { Theme } from '../../entities/Theme';
import useFullBrightness from '../../hooks/useFullBrightness';
import useStyle from '../../hooks/useStyle';
import Barcode from '../barcode/Barcode';
import { Header, Headline } from '../text';
import BaseBottomSheet from './BaseBottomSheet';

type CardSheet = Omit<BaseBottomSheet, 'open'> & {
  open: (card: Card) => void;
};

const CardSheetComponent = (_: unknown, ref: ForwardedRef<CardSheet>) => {
  const bottomSheetRef = useRef<BaseBottomSheet>(null);
  const styles = useStyle(createStyles);
  const [card, setCard] = useState<Card | undefined>(undefined);
  useFullBrightness(card === undefined);

  const snapPoints = useMemo(() => ['90%'], []);

  useImperativeHandle(
    ref,
    () => ({
      ...bottomSheetRef.current!,
      open: (card: Card) => {
        setCard(card);
        bottomSheetRef.current?.open();
      }
    }),
    []
  );

  const handleClose = useCallback(() => {
    setCard(undefined);
  }, []);

  return (
    <BaseBottomSheet
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      onClose={handleClose}
      contentContainerStyle={styles.container}>
      {card ? (
        <>
          <View style={[styles.cardContainer, { backgroundColor: card.color }]}>
            {card?.image ? (
              <Image
                source={card?.image}
                style={styles.image}
                contentFit="contain"
              />
            ) : (
              <Header>{card.title}</Header>
            )}
            <View style={styles.barCodeContainer}>
              <Barcode content={card.barcode} format={card.format} />
              <Headline style={styles.barcodeText}>{card.barcode}</Headline>
            </View>
          </View>
        </>
      ) : undefined}
    </BaseBottomSheet>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: theme.spacing.regular
    },
    cardContainer: {
      borderRadius: theme.layout.rounded.large,
      gap: theme.spacing.large,
      padding: theme.spacing.medium,
      borderColor: theme.color.border.default,
      borderWidth: StyleSheet.hairlineWidth
    },
    image: {
      flex: 1,
      aspectRatio: 1,
      width: '40%',
      alignSelf: 'center'
    },
    barCodeContainer: {
      borderRadius: theme.layout.rounded.regular,
      padding: theme.spacing.regular,
      backgroundColor: theme.color.white,
      justifyContent: 'center',
      alignItems: 'center'
    },
    barcodeText: {
      color: theme.color.black
    }
  });

// eslint-disable-next-line @typescript-eslint/no-redeclare
const CardSheet = forwardRef<CardSheet, unknown>(CardSheetComponent);

export default CardSheet;
