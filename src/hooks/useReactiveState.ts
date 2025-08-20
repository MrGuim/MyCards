import { useCallback, useEffect, useRef, useState } from 'react';

type UseReactiveStateResponse<T> = [
  T,
  (value: T | ((prevValue: T) => T)) => void
];

/**
 * A hook that detects when an initial value changes and provides utilities to work with it.
 * This is useful for props that can change over time and you need to react to those changes.
 *
 * @param initialValue - The value to track for changes
 * @returns An object containing the current value and utilities to manage it
 */
export default function useReactiveState<T>(
  initialValue: T
): UseReactiveStateResponse<T> {
  const [currentValue, setCurrentValue] = useState<T>(initialValue);
  const previousValueRef = useRef<T>(initialValue);
  const isFirstRenderRef = useRef<boolean>(true);

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }

    if (previousValueRef.current !== initialValue) {
      previousValueRef.current = initialValue;
      setCurrentValue(initialValue);
    }
  }, [initialValue]);

  const setValue = useCallback((value: T | ((prevValue: T) => T)) => {
    setCurrentValue(value);
    previousValueRef.current =
      typeof value === 'function'
        ? (value as (prevValue: T) => T)(previousValueRef.current)
        : value;
  }, []);

  return [currentValue, setValue];
}
