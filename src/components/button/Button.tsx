import { useCallback } from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming
} from 'react-native-reanimated';

import { Theme } from '../../entities/Theme';
import useHaptic from '../../hooks/useHaptic';
import useStyle from '../../hooks/useStyle';
import { Caption, Paragraph } from '../text';

interface ButtonProps {
  children: string;
  onPress?: () => void;
  disable?: boolean;
  fit?: boolean;
  style?: StyleProp<ViewStyle>;
}

export default function Button({
  children,
  onPress: onPressProps,
  disable,
  fit,
  style
}: ButtonProps) {
  const styles = useStyle(createStyles);
  const impact = useHaptic();
  const bounce = useSharedValue(1);

  const containerAnimationStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: withTiming(bounce.value, {
          duration: 250,
          easing: Easing.bezier(0.25, 0.1, 0.25, 1)
        })
      }
    ]
  }));

  const containerStyle: StyleProp<ViewStyle> = {
    ...(fit && styles.fit)
  };

  const onPressIn = useCallback(() => {
    bounce.value = !disable ? 0.98 : 1;
  }, [bounce, disable]);

  const onPressOut = useCallback(() => {
    bounce.value = 1;
  }, [bounce]);

  const onPress = useCallback(() => {
    if (!disable && onPressProps) {
      impact();
      onPressProps();
    }
  }, [disable, impact, onPressProps]);

  return (
    <Pressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      style={style}>
      <Animated.View
        style={[
          styles.container,
          containerAnimationStyle,
          containerStyle,
          disable && styles.disabled
        ]}>
        {!fit ? (
          <Paragraph style={styles.title}>{children}</Paragraph>
        ) : (
          <Caption style={styles.title}>{children}</Caption>
        )}
      </Animated.View>
    </Pressable>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.color.primary,
      borderRadius: theme.layout.rounded.full,
      paddingVertical: theme.spacing.regular
    },
    title: {
      color: theme.color.white,
      textAlign: 'center'
    },
    disabled: {
      backgroundColor: theme.color.background.light
    },
    fit: {
      alignSelf: 'flex-start',
      paddingHorizontal: theme.spacing.regular,
      paddingVertical: theme.spacing.tiny
    }
  });
