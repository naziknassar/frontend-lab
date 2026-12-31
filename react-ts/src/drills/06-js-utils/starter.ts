// DRILL 06 (15 min): debounce, once, groupBy and flatten (any depth).
// No libraries, no Object.groupBy, no Array.flat.
export function debounce<A extends unknown[]>(fn: (...args: A) => void, ms: number): (...args: A) => void {
  return fn // TODO
}

export function once<R>(fn: () => R): () => R {
  return fn // TODO
}

export function groupBy<T>(items: T[], key: (item: T) => string): Record<string, T[]> {
  return {} // TODO
}

export type Nested<T> = T | Nested<T>[]

export function flatten<T>(items: Nested<T>[]): T[] {
  return [] // TODO
}
