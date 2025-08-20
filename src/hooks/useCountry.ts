import { useEffect, useRef, useState } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import DeviceCountry from 'react-native-device-country';

export default function useCountry(): string | undefined {
  const [countryCode, setCountryCode] = useState<string | undefined>(undefined);
  const appState = useRef(AppState.currentState);

  const getCountryCode = async () => {
    const result = await DeviceCountry.getCountryCode();
    setCountryCode(result.code);
  };

  useEffect(() => {
    getCountryCode();

    const sub = AppState.addEventListener('change', (next: AppStateStatus) => {
      if (appState.current.match(/inactive|background/) && next === 'active') {
        getCountryCode();
      }
      appState.current = next;
    });

    return () => sub.remove();
  }, []);

  return countryCode;
}
