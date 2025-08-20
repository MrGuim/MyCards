import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';

import CheckCircleIcon from '../../assets/icons/CheckCircle.svg';
import GearIcon from '../../assets/icons/Gear.svg';
import { Theme } from '../../entities/Theme';
import useStyle from '../../hooks/useStyle';
import { useTheme } from '../../hooks/useTheme';
import PressableIcon from '../button/PressableIcon';
import { Paragraph } from '../text';

interface ListRadioItemProps {
  onSelect?: () => void;
  onOptionPress?: () => void;
  iconComponent?: ReactNode;
  selected?: boolean;
  label: string;
  last?: boolean;
}

export default function ListRadioItem({
  onSelect,
  iconComponent,
  selected,
  label,
  onOptionPress,
  last = false
}: ListRadioItemProps) {
  const styles = useStyle(createStyles);
  const { theme } = useTheme();

  return (
    <Pressable onPress={onSelect} disabled={!onSelect}>
      <View style={[styles.container, !last ? styles.border : null]}>
        <View style={[styles.borderContainer, styles.leftContainer]}>
          {iconComponent && iconComponent}
          <Paragraph numberOfLines={1}>{label}</Paragraph>
        </View>
        <View style={styles.borderContainer}>
          {onOptionPress ? (
            <PressableIcon
              icon={GearIcon}
              onPress={onOptionPress}
              color={theme.color.content.default}
              size={theme.layout.icon.small}
            />
          ) : undefined}
          {selected ? (
            <PressableIcon
              icon={CheckCircleIcon}
              onPress={() => onSelect?.()}
              color={theme.color.primary}
              size={theme.layout.icon.small}
            />
          ) : (
            <View style={styles.empty} />
          )}
        </View>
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
      paddingVertical: theme.spacing.small,
      gap: theme.spacing.regular
    },
    border: {
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.color.border.default
    },
    borderContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.small
    },
    leftContainer: {
      flexShrink: 1
    },
    empty: {
      width: theme.layout.icon.small,
      height: theme.layout.icon.small,
      borderColor: theme.color.border.default,
      borderWidth: StyleSheet.hairlineWidth,
      borderRadius: theme.layout.rounded.full
    }
  });
