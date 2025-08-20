import { useCameraPermissions } from 'expo-camera';
import { useCallback } from 'react';

import { openAppSettings } from '../helpers/linking';
import { generateRandomHex } from '../helpers/random';

export default function useCamera(): () => Promise<
  { content: string; filename: string } | undefined
> {
  const [permission, requestPermission] = useCameraPermissions();

  return openCamera;
}
