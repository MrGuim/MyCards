import { useContext } from "react";

import { ThemeContext } from "../providers/ThemeProvider";

/**
 * Custom hook that provides access to the theme context.
 *
 * @returns The theme context value from ThemeProvider, which typically includes
 * theme-related data and methods for managing the application's theme.
 *
 * @throws Will throw an error if used outside of a ThemeProvider.
 */
export const useTheme = () => useContext(ThemeContext);
