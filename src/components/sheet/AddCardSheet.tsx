import { useNavigation } from '@react-navigation/native';
import { BarcodeScanningResult, CameraView } from 'expo-camera';
import {
  ForwardedRef,
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState
} from 'react';
import {
  LayoutChangeEvent,
  StyleSheet,
  useWindowDimensions,
  View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BarCodeIcon from '../../assets/icons/BarCode.svg';
import { CardProvider } from '../../entities/Cards';
import { Theme } from '../../entities/Theme';
import useStyle from '../../hooks/useStyle';
import { useTheme } from '../../hooks/useTheme';
import { useCardStore } from '../../store/card';
import BaseBottomSheet from './BaseBottomSheet';

type AddCardSheet = Omit<BaseBottomSheet, 'open'> & {
  open: (cardProvider: CardProvider) => void;
};

const AddCardSheetComponent = (_: unknown, ref: ForwardedRef<AddCardSheet>) => {
  const bottomSheetRef = useRef<BaseBottomSheet>(null);
  const styles = useStyle(createStyles);
  const isScannedRef = useRef(false);
  const cardProviderRef = useRef<CardProvider | undefined>(undefined);
  const { theme } = useTheme();
  const { bottom } = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [cameraHeight, setCameraHeight] = useState<number>(0);
  const navigation = useNavigation();

  const snapPoints = useMemo(
    () => [
      cameraHeight +
        bottom +
        theme.spacing.medium * 2 +
        theme.spacing.regular * 2 +
        18,
      '90%'
    ],
    [bottom, cameraHeight, theme.spacing.medium, theme.spacing.regular]
  );

  useImperativeHandle(
    ref,
    () => ({
      ...bottomSheetRef.current!,
      open: (cardProvider: CardProvider) => {
        cardProviderRef.current = cardProvider;
        bottomSheetRef.current?.open();
      }
    }),
    []
  );

  const handleLayout = useCallback((event: LayoutChangeEvent) => {
    const { height } = event.nativeEvent.layout;
    setCameraHeight(height);
  }, []);

  const handleBarcodeScanned = useCallback(
    (scanResult: BarcodeScanningResult) => {
      if (isScannedRef.current || !cardProviderRef.current) return;
      isScannedRef.current = true;

      useCardStore.getState().actions.addCard({
        color: cardProviderRef.current.color,
        title: cardProviderRef.current.name,
        barcode: scanResult.data,
        image: cardProviderRef.current.image,
        format: scanResult.type
      });

      bottomSheetRef.current?.close();
      if (navigation.canGoBack()) {
        navigation.goBack();
      }
    },
    [navigation]
  );

  return (
    <BaseBottomSheet
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      contentContainerStyle={styles.container}>
      <View
        style={[
          styles.cameraContainer,
          { width: width - theme.spacing.regular * 2 }
        ]}>
        <CameraView
          onLayout={handleLayout}
          style={styles.cameraView}
          onBarcodeScanned={handleBarcodeScanned}>
          <BarCodeIcon height={'75%'} width={'75%'} style={styles.barCode} />
        </CameraView>
      </View>
    </BaseBottomSheet>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: theme.spacing.regular
    },
    description: {
      color: theme.color.content.secondary
    },
    cameraContainer: {
      borderRadius: theme.layout.rounded.regular,
      marginVertical: theme.spacing.medium,
      aspectRatio: 4 / 3,
      overflow: 'hidden'
    },
    cameraView: {
      flex: 1,
      padding: theme.spacing.large,
      justifyContent: 'center',
      alignItems: 'center'
    },
    barCode: {
      opacity: 0.6
    }
  });

// eslint-disable-next-line @typescript-eslint/no-redeclare
const AddCardSheet = forwardRef<AddCardSheet, unknown>(AddCardSheetComponent);

export default AddCardSheet;
