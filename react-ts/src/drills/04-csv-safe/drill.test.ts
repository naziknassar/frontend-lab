import { expect, test } from 'vitest'

const { toCsv } = (await import(
  process.env.SOL ? './solution' : './starter'
)) as typeof import('./solution')

test('joins cells and rows', () => {
  expect(toCsv([['a', 'b'], ['c', 'd']])).toBe('a,b\r\nc,d')
})

test('quotes commas, quotes and new lines', () => {
  expect(toCsv([['a,b', 'say "hi"', 'x\ny']])).toBe('"a,b","say ""hi""","x\ny"')
})

test('blocks formulas', () => {
  expect(toCsv([['=1+1', '@cmd', '-2', '+3']])).toBe("'=1+1,'@cmd,'-2,'+3")
})
