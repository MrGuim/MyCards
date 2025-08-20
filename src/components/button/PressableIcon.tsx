import { memo, useCallback } from 'react';
import { StyleProp, View, ViewProps, ViewStyle } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';

import useHaptic from '../../hooks/useHaptic';
import { useTheme } from '../../hooks/useTheme';
import { layout } from '../../theme/layout';
import { IconNode } from '../../types/icons';

interface PressableIconProps extends ViewProps {
  icon: IconNode;
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  size?: number;
  color?: string;
}

const PressableIcon = ({
  icon: Icon,
  onPress,
  disabled = false,
  style,
  size = layout.icon.regular,
  color: colorProps,
  ...rest
}: PressableIconProps) => {
  const { theme } = useTheme();

  const impact = useHaptic();

  const color = colorProps ?? theme.color.content.default;

  const handlePress = useCallback(() => {
    if (!disabled && onPress) {
      impact();
      onPress();
    }
  }, [disabled, onPress, impact]);

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      hitSlop={theme.layout.hitSlop}>
      <View {...rest} style={[style]}>
        <Icon color={color} width={size} height={size} />
      </View>
    </Pressable>
  );
};

export default memo(PressableIcon);
