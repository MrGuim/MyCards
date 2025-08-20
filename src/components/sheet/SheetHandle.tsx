import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Theme } from '../../entities/Theme';
import useStyle from '../../hooks/useStyle';

const SheetHandle = () => {
  const styles = useStyle(createStyles);

  return (
    <View style={styles.header}>
      <View style={styles.indicator} />
    </View>
  );
};

export default SheetHandle;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    header: {
      alignContent: 'center',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 14
    },
    indicator: {
      position: 'absolute',
      width: 24,
      height: 4,
      borderRadius: theme.layout.rounded.full,
      backgroundColor: theme.color.background.light
    }
  });
