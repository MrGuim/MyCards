import { PersistStorage } from "zustand/middleware";

import { storage } from "../helpers/storage";

export const persistStorage: PersistStorage<any> = {
  getItem: (name: string) => {
    return storage.get(name);
  },
  setItem: (name: string, value: any) => {
    storage.set(name, value);
  },
  removeItem: (name: string) => {
    storage.remove(name);
  },
};
