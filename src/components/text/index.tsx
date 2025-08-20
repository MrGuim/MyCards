import React from 'react';
import { StyleSheet, Text as NativeText, TextProps } from 'react-native';

import { Theme } from '../../entities/Theme';
import useStyle from '../../hooks/useStyle';
import { useTheme } from '../../hooks/useTheme';

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    defaultStyle: {
      color: theme.color.content.default,
      flexShrink: 1
    }
  });

type TextComponentProps = TextProps;

export function Title({ ...props }: TextComponentProps) {
  const { theme } = useTheme();
  const styles = useStyle(createStyles);

  return (
    <NativeText
      {...props}
      style={[theme.typography.title, styles.defaultStyle, props.style]}
    />
  );
}

export function Header({ ...props }: TextComponentProps) {
  const { theme } = useTheme();
  const styles = useStyle(createStyles);

  return (
    <NativeText
      {...props}
      style={[theme.typography.header, styles.defaultStyle, props.style]}
    />
  );
}

export function Subheader({ ...props }: TextComponentProps) {
  const { theme } = useTheme();
  const styles = useStyle(createStyles);

  return (
    <NativeText
      {...props}
      style={[theme.typography.subheader, styles.defaultStyle, props.style]}
    />
  );
}

export function Headline({ ...props }: TextComponentProps) {
  const { theme } = useTheme();
  const styles = useStyle(createStyles);

  return (
    <NativeText
      {...props}
      style={[theme.typography.headline, styles.defaultStyle, props.style]}
    />
  );
}

export function Paragraph({ ...props }: TextComponentProps) {
  const { theme } = useTheme();
  const styles = useStyle(createStyles);

  return (
    <NativeText
      {...props}
      style={[theme.typography.paragraph, styles.defaultStyle, props.style]}
    />
  );
}

export function Caption({ ...props }: TextComponentProps) {
  const { theme } = useTheme();
  const styles = useStyle(createStyles);

  return (
    <NativeText
      {...props}
      style={[theme.typography.caption, styles.defaultStyle, props.style]}
    />
  );
}
