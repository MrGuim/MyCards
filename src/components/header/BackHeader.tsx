import { useNavigation } from '@react-navigation/native';
import React from 'react';

import ArrowLeftIcon from '../../assets/icons/ArrowLeft.svg';
import PressableIcon from '../button/PressableIcon';
import Header from './Header';

interface BackHeaderProps {
  title: string;
  rightComponent?: React.ReactNode;
  onPressBack?: () => void;
}

export default function BackHeader({
  title,
  rightComponent,
  onPressBack
}: BackHeaderProps) {
  const navigation = useNavigation();

  return (
    <Header
      leftComponent={
        <PressableIcon
          icon={ArrowLeftIcon}
          onPress={() => (onPressBack ? onPressBack() : navigation.goBack())}
        />
      }
      title={title}
      rightComponent={rightComponent}
    />
  );
}
