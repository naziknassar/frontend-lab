// DRILL 02 (10 min): useFetch loads `url`, checks the JSON with `parse`,
// and returns loading, success or error. Cancel the old request when the
// url changes. A non-2xx status is an error.
export type FetchState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error }

export function useFetch<T>(url: string, parse: (json: unknown) => T): FetchState<T> {
  return { status: 'loading' } // TODO
}
