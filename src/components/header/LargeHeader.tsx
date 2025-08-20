import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';

import { Theme } from '../../entities/Theme';
import useStyle from '../../hooks/useStyle';
import { useTheme } from '../../hooks/useTheme';
import { Title } from '../text';

interface LargeHeaderProps {
  title: string;
  rightComponent: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
}

export default function LargeHeader({
  title,
  rightComponent,
  style,
  onPress
}: LargeHeaderProps) {
  const styles = useStyle(createStyles);

  return (
    <Pressable onPress={onPress} disabled={!onPress}>
      <View style={[styles.headerContainer, style]}>
        <Title numberOfLines={1} style={styles.headerTitle}>
          {title}
        </Title>

        {rightComponent}
      </View>
    </Pressable>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    headerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: theme.spacing.regular
    },
    headerTitle: {
      flex: 1,
      fontWeight: 'bold',
      marginRight: theme.spacing.medium
    }
  });
