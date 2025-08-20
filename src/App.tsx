import './translation';

import * as SplashScreen from 'expo-splash-screen';
import { useCallback, useEffect } from 'react';

import Navigation from './navigation';
import Providers from './providers';
import { migrate } from './services/migrations';

SplashScreen.preventAutoHideAsync();

const App = () => {
  const onReady = useCallback(() => {
    SplashScreen.hideAsync();
  }, []);

  useEffect(() => {
    migrate();
  }, []);

  return (
    <Providers>
      <Navigation onReady={onReady} />
    </Providers>
  );
};

export default App;
