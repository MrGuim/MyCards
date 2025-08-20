import { useMemo } from "react";

import { Theme } from "../entities/Theme";
import { useTheme } from "./useTheme";

type Generator<T extends object> = (theme: Theme) => T;

/**
 * A custom hook for generating and memoizing theme-dependent styles.
 *
 * This hook takes a generator function that receives the current theme and returns
 * a style object. The styles are automatically memoized and will only be recalculated
 * when the theme or generator function changes, providing performance optimization
 * for theme-dependent styling.
 *
 * @template T - The type of the style object that will be returned
 * @param fn - A generator function that takes the current theme and returns a style object
 * @returns The memoized style object generated from the current theme
 *
 */
const useStyle = <T extends object>(fn: Generator<T>) => {
  const { theme } = useTheme();
  return useMemo(() => fn(theme), [fn, theme]);
};

export default useStyle;
