import PROVIDERS from '../assets/cards/providers.json';
import { CardProvider } from '../entities/Cards';

export default function useCardProviders(): CardProvider[] {
  console.log('useCardProviders', PROVIDERS);
  return PROVIDERS;
}
