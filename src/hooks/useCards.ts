import { useMemo } from 'react';

import { Card } from '../entities/Cards';
import { useCardStore } from '../store/card';

export default function useCards(): Card[] {
  const cards = useCardStore((state) => state.cards);
  const sortedCards = useMemo(
    () => Object.values(cards).sort((a, b) => a.position - b.position),
    [cards]
  );

  return sortedCards;
}
