import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetProps,
  BottomSheetView
} from '@gorhom/bottom-sheet';
import {
  ForwardedRef,
  forwardRef,
  ReactNode,
  useCallback,
  useImperativeHandle,
  useRef
} from 'react';
import { useTranslation } from 'react-i18next';
import {
  LayoutChangeEvent,
  StyleProp,
  StyleSheet,
  useWindowDimensions,
  ViewProps,
  ViewStyle
} from 'react-native';

import { Theme } from '../../entities/Theme';
import useStyle from '../../hooks/useStyle';
import SheetHandle from './SheetHandle';

type BaseBottomSheet = BottomSheet & {
  open: () => void;
};

type BaseBottomSheetProps = {
  children: ReactNode;
  onLayout?: (event: LayoutChangeEvent) => void;
  ContainerComponent?: React.FC<ViewProps & { children: ReactNode }>;
  contentContainerStyle?: StyleProp<ViewStyle>;
} & BottomSheetProps;

const BaseBottomSheetComponent = (
  {
    children,
    onLayout,
    ContainerComponent,
    contentContainerStyle,
    ...props
  }: BaseBottomSheetProps,
  ref: ForwardedRef<BaseBottomSheet>
) => {
  const styles = useStyle(createStyles);
  const { t } = useTranslation();
  const { width, height } = useWindowDimensions();
  const bottomSheetRef = useRef<BottomSheet>(null);

  useImperativeHandle(ref, () => ({
    ...bottomSheetRef.current!,
    open: () => {
      bottomSheetRef.current?.snapToIndex(0);
    }
  }));

  const renderBackdrop = useCallback(
    (p: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...p}
        accessibilityLabel={t('accessibility.common.back')}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        style={[styles.backdrop, { width, height }]}
      />
    ),
    [height, styles.backdrop, t, width]
  );

  const ContainerView = ContainerComponent
    ? ContainerComponent
    : BottomSheetView;

  return (
    <BottomSheet
      index={-1}
      accessible={false}
      handleComponent={() => <SheetHandle />}
      backdropComponent={renderBackdrop}
      enableDynamicSizing={false}
      backgroundStyle={styles.container}
      ref={bottomSheetRef}
      enablePanDownToClose
      {...props}>
      <ContainerView
        onLayout={onLayout}
        style={[styles.container, contentContainerStyle]}>
        {children}
      </ContainerView>
    </BottomSheet>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.color.background.dark
    },
    backdrop: {
      backgroundColor: theme.color.background.default,
      position: 'absolute'
    }
  });

// eslint-disable-next-line @typescript-eslint/no-redeclare
const BaseBottomSheet = forwardRef<BaseBottomSheet, BaseBottomSheetProps>(
  BaseBottomSheetComponent
);

export default BaseBottomSheet;
