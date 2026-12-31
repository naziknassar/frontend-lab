import { expect, test, vi } from 'vitest'

const { debounce, once, groupBy, flatten } = (await import(
  process.env.SOL ? './solution' : './starter'
)) as typeof import('./solution')

test('debounce runs once with the last value', () => {
  vi.useFakeTimers()
  const fn = vi.fn()
  const run = debounce(fn, 100)
  run('a')
  run('b')
  vi.advanceTimersByTime(100)
  expect(fn.mock.calls).toEqual([['b']])
  vi.useRealTimers()
})

test('once calls the function one time', () => {
  const fn = vi.fn(() => 7)
  const run = once(fn)
  expect([run(), run()]).toEqual([7, 7])
  expect(fn).toHaveBeenCalledTimes(1)
})

test('groupBy groups by the key', () => {
  expect(groupBy(['aa', 'b', 'cc'], (s) => String(s.length))).toEqual({ '1': ['b'], '2': ['aa', 'cc'] })
})

test('flatten handles any depth', () => {
  expect(flatten<number>([1, [2, [3, [4]]]])).toEqual([1, 2, 3, 4])
})
