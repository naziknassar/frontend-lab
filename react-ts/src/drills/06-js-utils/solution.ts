export function debounce<A extends unknown[]>(fn: (...args: A) => void, ms: number): (...args: A) => void {
  let id: ReturnType<typeof setTimeout> | undefined
  return (...args) => {
    clearTimeout(id)
    id = setTimeout(() => fn(...args), ms)
  }
}

export function once<R>(fn: () => R): () => R {
  let result: { value: R } | undefined
  return () => (result ??= { value: fn() }).value
}

export function groupBy<T>(items: T[], key: (item: T) => string): Record<string, T[]> {
  const groups: Record<string, T[]> = {}
  for (const item of items) (groups[key(item)] ??= []).push(item)
  return groups
}

export type Nested<T> = T | Nested<T>[]

export function flatten<T>(items: Nested<T>[]): T[] {
  return items.reduce<T[]>(
    (all, item) => all.concat(Array.isArray(item) ? flatten(item) : [item]),
    [],
  )
}
