import { reloadAppAsync } from 'expo';
import { Image } from 'expo-image';
import { useCallback } from 'react';

import { storage } from '../helpers/storage';
import { useUserStore } from '../store/user';

export default function useResetApp(): () => void {
  const reset = useCallback(() => {
    // clear stores
    useUserStore.getState().actions.reset();

    // clear images
    Image.clearDiskCache();
    Image.clearMemoryCache();

    // clear storages
    storage.clear();

    // restart app
    reloadAppAsync();
  }, []);

  return reset;
}
