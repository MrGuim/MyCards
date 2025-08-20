import { ReactNode } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { useTheme } from "../hooks/useTheme";
import ThemeProvider from "./ThemeProvider";

interface ProvidersProps {
  children: ReactNode;
}

const SafeAreaContainer = ({ children }: ProvidersProps) => {
  const { theme } = useTheme();

  return (
    <SafeAreaProvider style={{ backgroundColor: theme.color.background }}>
      {children}
    </SafeAreaProvider>
  );
};

const Providers = ({ children }: ProvidersProps) => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <SafeAreaContainer>
          <KeyboardProvider>{children}</KeyboardProvider>
        </SafeAreaContainer>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
};

export default Providers;
