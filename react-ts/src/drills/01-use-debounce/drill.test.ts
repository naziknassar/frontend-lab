import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'

const { useDebounce } = (await import(
  process.env.SOL ? './solution' : './starter'
)) as typeof import('./solution')

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

const setup = () =>
  renderHook(({ v }) => useDebounce(v, 300), { initialProps: { v: 'a' } })

test('returns the first value at once', () => {
  expect(setup().result.current).toBe('a')
})

test('updates only after the delay', () => {
  const { result, rerender } = setup()
  rerender({ v: 'b' })
  act(() => void vi.advanceTimersByTime(299))
  expect(result.current).toBe('a')
  act(() => void vi.advanceTimersByTime(1))
  expect(result.current).toBe('b')
})

test('a new change restarts the timer', () => {
  const { result, rerender } = setup()
  rerender({ v: 'b' })
  act(() => void vi.advanceTimersByTime(200))
  rerender({ v: 'c' })
  act(() => void vi.advanceTimersByTime(200))
  expect(result.current).toBe('a')
  act(() => void vi.advanceTimersByTime(100))
  expect(result.current).toBe('c')
})
