import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

import { deepMerge } from '../helpers/immer';
import { persistStorage } from './storage';

type Actions = Record<string, (...args: any[]) => any>;

export type ActionsCreator<T, A extends Actions> = (
  set: (state: Partial<T> | ((state: T) => void)) => void,
  get: () => T & { actions: A }
) => A;

/**
 * Creates a generic Zustand store with immer and optional persistence
 *
 * @param defaultState The default state (excluding actions)
 * @param actionsCreator Function that creates actions using set and get
 * @param params Optional parameters including storageName for persistence
 * @returns A Zustand store with the provided state and actions
 */
export function createStore<
  State extends object,
  A extends Actions,
  FullState extends State & { actions: A }
>(
  defaultState: State,
  actionsCreator: ActionsCreator<State, A>,
  params?: {
    storage?: string;
    partialize?: (state: FullState) => Partial<FullState>;
  }
) {
  const createState = (set: any, get: any): FullState =>
    ({
      ...defaultState,
      actions: actionsCreator(set, get)
    }) as FullState;

  if (params?.storage) {
    return create<FullState>()(
      persist(immer<FullState>(createState), {
        name: params.storage,
        storage: persistStorage,
        partialize: params.partialize
          ? params.partialize
          : ({ actions, ...rest }: FullState) => rest,
        merge: (persistedState, currentState) => {
          const merged = deepMerge<FullState>(
            currentState,
            persistedState as Partial<FullState>
          );

          merged.actions = currentState.actions;

          const res = {
            ...defaultState,
            ...merged
          };

          return res;
        }
      })
    );
  }

  return create<FullState>()(immer<FullState>(createState));
}
