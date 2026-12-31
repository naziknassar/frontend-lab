import { renderHook, waitFor } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'

const { useFetch } = (await import(
  process.env.SOL ? './solution' : './starter'
)) as typeof import('./solution')

afterEach(() => vi.unstubAllGlobals())

const parse = (json: unknown) => String(json)
const reply = (body: string, status = 200) => new Response(JSON.stringify(body), { status })

test('goes from loading to success', async () => {
  vi.stubGlobal('fetch', vi.fn(async () => reply('rooms')))
  const { result } = renderHook(() => useFetch('/a', parse))
  expect(result.current.status).toBe('loading')
  await waitFor(() => expect(result.current).toEqual({ status: 'success', data: 'rooms' }))
})

test('treats a bad status as an error', async () => {
  vi.stubGlobal('fetch', vi.fn(async () => reply('no', 500)))
  const { result } = renderHook(() => useFetch('/a', parse))
  await waitFor(() => expect(result.current.status).toBe('error'))
})

test('cancels the old request when the url changes', () => {
  const signals: AbortSignal[] = []
  vi.stubGlobal('fetch', vi.fn((_url: string, init?: RequestInit) => {
    if (init?.signal) signals.push(init.signal)
    return new Promise<Response>(() => {})
  }))
  const { rerender } = renderHook(({ url }) => useFetch(url, parse), { initialProps: { url: '/a' } })
  rerender({ url: '/b' })
  expect(signals[0]?.aborted).toBe(true)
  expect(signals[1]?.aborted).toBe(false)
})
