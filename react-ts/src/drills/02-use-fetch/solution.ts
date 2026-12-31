import { useEffect, useState } from 'react'

export type FetchState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error }

export function useFetch<T>(url: string, parse: (json: unknown) => T): FetchState<T> {
  const [result, setResult] = useState<{ url: string; state: FetchState<T> }>()

  useEffect(() => {
    const controller = new AbortController()
    const save = (state: FetchState<T>) => {
      if (!controller.signal.aborted) setResult({ url, state })
    }

    async function load() {
      try {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) throw new Error(`Request failed: ${response.status}`)
        save({ status: 'success', data: parse(await response.json()) })
      } catch (error) {
        save({ status: 'error', error: error instanceof Error ? error : new Error(String(error)) })
      }
    }

    void load()
    return () => controller.abort()
  }, [url, parse])

  // A result for an older url counts as loading.
  return result?.url === url ? result.state : { status: 'loading' }
}
