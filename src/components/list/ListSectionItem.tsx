import { Image, ImageSource } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';

import ChevronRightIcon from '../../assets/icons/ChevronRight.svg';
import { Theme } from '../../entities/Theme';
import useStyle from '../../hooks/useStyle';
import { useTheme } from '../../hooks/useTheme';
import { IconNode } from '../../types/icons';
import { Caption, Headline } from '../text';

interface ListSectionItemProps {
  onPress?: () => void;
  Icon?: ImageSource | string | number | IconNode;
  label: string;
  value?: string;
  last?: boolean;
}

export default function ListSectionItem({
  onPress,
  Icon,
  label,
  value,
  last = false
}: ListSectionItemProps) {
  const styles = useStyle(createStyles);
  const { theme } = useTheme();

  return (
    <Pressable onPress={onPress} disabled={!onPress}>
      <View style={[styles.container, !last ? styles.border : null]}>
        <View style={styles.sideContainer}>
          {Icon ? (
            typeof Icon === 'function' ? (
              <Icon
                color={theme.color.content.default}
                width={theme.layout.icon.small}
                height={theme.layout.icon.small}
              />
            ) : (
              <Image source={Icon} style={styles.icon} />
            )
          ) : undefined}
          <Headline>{label}</Headline>
        </View>
        <View style={styles.sideContainer}>
          <Caption numberOfLines={1} style={styles.value}>
            {value}
          </Caption>
          <ChevronRightIcon
            color={theme.color.content.secondary}
            width={theme.layout.icon.small}
            height={theme.layout.icon.small}
          />
        </View>
      </View>
    </Pressable>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      paddingVertical: theme.spacing.small,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    border: {
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.color.border.default
    },
    sideContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.small
    },
    value: {
      color: theme.color.content.secondary
    },
    icon: {
      width: theme.layout.icon.regular,
      height: theme.layout.icon.regular
    }
  });
