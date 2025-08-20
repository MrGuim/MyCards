import { Card } from '../entities/Cards';
import { clone } from '../helpers/immer';
import { uuidv4 } from '../helpers/random';
import { ActionsCreator, createStore } from './store';

type CardStoreActions = {
  reset: () => void;
  addCard: (card: Omit<Card, 'id' | 'position'>) => Card;
  updateCard: (id: string, card: Partial<Card>) => void;
  removeCard: (id: string) => void;
};

export type CardStore = {
  cards: {
    [K in string]: Card;
  };
};

const DEFAULT_STATE: CardStore = {
  cards: {}
};

const actions: ActionsCreator<CardStore, CardStoreActions> = (set, get) => ({
  reset: () => set(() => DEFAULT_STATE),
  addCard: (card) => {
    const newCard = {
      id: uuidv4(),
      position: Object.keys(get().cards).length,
      ...card
    };

    set((state) => ({
      cards: {
        ...state.cards,
        [newCard.id]: clone(newCard)
      }
    }));

    return newCard;
  },
  updateCard: (id, card) => {
    if (!get().cards[id]) {
      throw new Error(`Card with id ${id} does not exist`);
    }
    set((state) => ({
      cards: {
        ...state.cards,
        [id]: {
          ...state.cards[id],
          ...clone(card)
        }
      }
    }));
  },
  removeCard: (id) => {
    if (!get().cards[id]) {
      throw new Error(`Card with id ${id} does not exist`);
    }
    set((state) => {
      const { [id]: _, ...rest } = state.cards;
      return { cards: rest };
    });
  }
});

export const useCardStore = createStore(DEFAULT_STATE, actions, {
  storage: 'card-store'
});
