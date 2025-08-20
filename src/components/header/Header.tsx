import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { Theme } from '../../entities/Theme';
import useStyle from '../../hooks/useStyle';
import { useTheme } from '../../hooks/useTheme';
import { Headline } from '../text';

interface HeaderProps {
  title?: string;
  leftComponent?: React.ReactNode;
  rightComponent?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export default function Header({
  title,
  leftComponent,
  rightComponent,
  style
}: HeaderProps) {
  const styles = useStyle(createStyles);
  const { theme } = useTheme();

  return (
    <View style={[styles.headerContainer, style]}>
      {leftComponent ? (
        leftComponent
      ) : (
        <View style={{ width: theme.layout.icon.regular }} />
      )}

      {title && (
        <Headline numberOfLines={1} style={styles.headerTitle}>
          {title}
        </Headline>
      )}

      {rightComponent ? (
        rightComponent
      ) : (
        <View style={{ width: theme.layout.icon.regular }} />
      )}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    headerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: theme.spacing.regular,
      paddingVertical: theme.spacing.regular
    },
    headerTitle: {
      flex: 1,
      textAlign: 'center',
      fontWeight: 'bold',
      marginHorizontal: theme.spacing.medium
    }
  });
