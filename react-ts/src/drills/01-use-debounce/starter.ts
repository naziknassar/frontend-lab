// DRILL 01 (5 min): useDebounce returns the value only after it has

import { useEffect, useState } from "react";

// stopped changing for `delayMs`.
export function useDebounce<T>(value: T, delayMs: number): T {
  const [result, setResult] = useState(value);
  useEffect(() => {
    const timerId = setTimeout(() => setResult(value), delayMs);
    return () => clearTimeout(timerId);
  }, [value, delayMs]);
  return result;
}
