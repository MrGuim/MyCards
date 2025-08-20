import { forwardRef, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Animated,
  Easing,
  LayoutChangeEvent,
  StyleProp,
  StyleSheet,
  TextInput,
  useWindowDimensions,
  View,
  ViewStyle
} from 'react-native';
import { Pressable } from 'react-native-gesture-handler';

import ArrowLeftIcon from '../../assets/icons/ArrowLeft.svg';
import CrossIcon from '../../assets/icons/Cross.svg';
import MagnifyingIcon from '../../assets/icons/Magnifying.svg';
import { Theme } from '../../entities/Theme';
import useStyle from '../../hooks/useStyle';
import { useTheme } from '../../hooks/useTheme';
import PressableIcon from '../button/PressableIcon';

export interface SearchBarProps {
  onValueChange?: (text: string) => void;
  placeholder?: string;
  value: string;
  autoFocus?: boolean;
  onBack?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
  onCancel?: () => void;
  onLayout?: (event: LayoutChangeEvent) => void;
  style?: StyleProp<ViewStyle>;
}

const SearchBar = forwardRef<TextInput, SearchBarProps>(
  (
    {
      value,
      onValueChange,
      onFocus,
      onBlur,
      onLayout,
      onBack,
      onCancel,
      autoFocus,
      style,
      placeholder: placeholderProps
    },
    ref
  ) => {
    const { t } = useTranslation();
    const placeholder = placeholderProps || t('common.search');
    const { theme } = useTheme();
    const styles = useStyle(createStyles);
    const [animation] = useState(new Animated.Value(0));
    const [cancelWidth, setCancelWidth] = useState(0);
    const [backWidth, setBackWidth] = useState(0);
    const { width } = useWindowDimensions();
    const myRef = useRef<TextInput>(null);

    const clearInput = (): void => {
      onValueChange?.('');
      myRef.current?.clear();
    };
    const cancelInput = (): void => {
      myRef.current?.blur();
      onCancel?.();
    };

    const handleInputFocus = (): void => {
      animateTo(1);
      if (typeof onFocus === 'function') {
        onFocus();
      }
    };

    const handleInputBlur = (): void => {
      animateTo(0);
      if (typeof onBlur === 'function') {
        onBlur();
      }
    };

    const animateTo = (toValue: 1 | 0): void => {
      Animated.timing(animation, {
        toValue,
        easing: Easing.linear,
        duration: 200,
        useNativeDriver: false
      }).start();
    };

    return (
      <View style={[style, styles.container]} onLayout={onLayout}>
        {onBack ? (
          <PressableIcon
            icon={ArrowLeftIcon}
            onPress={onBack}
            onLayout={(e) => setBackWidth(e.nativeEvent.layout.width)}
            accessibilityLabel={t('accessibility.common.back')}
            style={styles.back}
          />
        ) : undefined}

        <Animated.View
          style={[
            styles.inputContainer,
            {
              width: animation.interpolate({
                inputRange: [0, 1],
                outputRange: [
                  width - theme.spacing.regular * 2 - backWidth,
                  width - theme.spacing.regular * 2 - cancelWidth - backWidth
                ]
              })
            }
          ]}>
          <MagnifyingIcon
            color={theme.color.content.default}
            style={styles.icon}
            width={theme.layout.icon.small}
            height={theme.layout.icon.small}
          />
          <TextInput
            ref={(node) => {
              // @ts-ignore
              myRef.current = node;
              if (typeof ref === 'function') {
                ref(node);
              } else if (ref) {
                ref.current = node;
              }
            }}
            style={styles.input}
            value={value}
            onChangeText={(e) => {
              if (onValueChange) {
                onValueChange(e);
              }
            }}
            autoComplete="off"
            autoCorrect={false}
            returnKeyType="search"
            placeholder={placeholder}
            placeholderTextColor={theme.color.content.secondary}
            selectionColor={theme.color.primary}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
            autoFocus={autoFocus}
          />
          {value ? (
            <Pressable onPress={clearInput} hitSlop={theme.layout.hitSlop}>
              <CrossIcon
                color={theme.color.content.default}
                style={styles.icon}
                width={theme.layout.icon.small}
                height={theme.layout.icon.small}
              />
            </Pressable>
          ) : null}
        </Animated.View>
        <View onLayout={(e) => setCancelWidth(e.nativeEvent.layout.width)}>
          <Pressable onPress={cancelInput}>
            <Animated.Text
              style={[
                styles.cancelText,
                {
                  opacity: animation,
                  transform: [
                    {
                      translateX: animation.interpolate({
                        inputRange: [0, 1],
                        outputRange: [
                          cancelWidth - theme.spacing.regular * 2,
                          0
                        ]
                      })
                    }
                  ]
                }
              ]}>
              {t('common.cancel')}
            </Animated.Text>
          </Pressable>
        </View>
      </View>
    );
  }
);

SearchBar.displayName = 'SearchBar';

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: theme.spacing.regular,
      flexDirection: 'row',
      alignItems: 'center'
    },
    icon: {
      marginHorizontal: theme.spacing.small
    },
    back: {
      paddingRight: theme.spacing.small
    },
    inputContainer: {
      backgroundColor: theme.color.background.light,
      paddingVertical: theme.spacing.small,
      flexDirection: 'row',
      borderRadius: theme.layout.rounded.full,
      alignItems: 'center',
      overflow: 'hidden'
    },
    input: {
      ...Object.fromEntries(
        Object.entries(theme.typography.paragraph).filter(
          ([key, _]) => key !== 'lineHeight'
        )
      ),
      flex: 1,
      color: theme.color.content.default
    },
    cancelText: {
      ...theme.typography.paragraph,
      color: theme.color.primary,
      marginLeft: theme.spacing.small
    }
  });

export default SearchBar;
