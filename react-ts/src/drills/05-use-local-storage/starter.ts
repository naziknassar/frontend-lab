// DRILL 05 (10 min): like useState, but saved in localStorage under `key`.
// Stored text that is broken or fails `isValid` gives `initial`.
export function useLocalStorage<T>(
  key: string,
  initial: T,
  isValid: (value: unknown) => value is T,
): [T, (next: T) => void] {
  return [initial, () => {}] // TODO
}
