import { act, renderHook } from '@testing-library/react'
import { beforeEach, expect, test } from 'vitest'

const { useLocalStorage } = (await import(
  process.env.SOL ? './solution' : './starter'
)) as typeof import('./solution')

const isNumber = (value: unknown): value is number => typeof value === 'number'
const setup = () => renderHook(() => useLocalStorage('count', 1, isNumber))

beforeEach(() => localStorage.clear())

test('reads a stored value', () => {
  localStorage.setItem('count', '5')
  expect(setup().result.current[0]).toBe(5)
})

test('saves a new value', () => {
  const { result } = setup()
  act(() => result.current[1](9))
  expect(result.current[0]).toBe(9)
  expect(localStorage.getItem('count')).toBe('9')
})

test.each(['{broken', '"text"'])('ignores bad stored data: %s', (stored) => {
  localStorage.setItem('count', stored)
  expect(setup().result.current[0]).toBe(1)
})
