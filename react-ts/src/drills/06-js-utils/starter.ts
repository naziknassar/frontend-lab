// DRILL 06: debounce, once, groupBy and flatten (any depth).

export function debounce<A extends unknown[]>(
  fn: (...args: A) => void,
  ms: number,
): (...args: A) => void {
  let timerId: ReturnType<typeof setTimeout>;
  return (...args: A) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), ms);
  };
}

export function once<R>(fn: () => R): () => R {
  let result: R;
  let hasRun = false;
  return () => {
    if (!hasRun) {
      result = fn();
      hasRun = true;
    }
    return result;
  };
}

export function groupBy<T>(
  items: T[],
  key: (item: T) => string,
): Record<string, T[]> {
  const groups: Record<string, T[]> = {};
  for (const item of items) {
    const label = key(item);
    if (!groups[label]) {
      groups[label] = [];
    }
    groups[label].push(item);
  }
  return groups;
}

export type Nested<T> = T | Nested<T>[];

export function flatten<T>(items: Nested<T>[]): T[] {
  const flat: T[] = [];
  for (const item of items) {
    if (Array.isArray(item)) {
      flat.push(...flatten(item));
    } else {
      flat.push(item);
    }
  }
  return flat;
}
