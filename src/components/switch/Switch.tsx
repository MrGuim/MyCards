import { Switch as SwitchComponent } from 'react-native-gesture-handler';

import { useTheme } from '../../hooks/useTheme';

interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  style?: object;
}

export default function Switch({ value, onValueChange, style }: SwitchProps) {
  const { theme } = useTheme();

  return (
    <SwitchComponent
      value={value}
      onValueChange={onValueChange}
      style={style}
      trackColor={{
        false: theme.color.background.dark,
        true: theme.color.primary
      }}
      thumbColor={
        theme.scheme === 'dark'
          ? theme.color.content.default
          : theme.color.background.default
      }
    />
  );
}
