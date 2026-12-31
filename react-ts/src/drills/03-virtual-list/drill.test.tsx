import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'

const { VirtualList } = (await import(
  process.env.SOL ? './solution' : './starter'
)) as typeof import('./solution')

const items = Array.from({ length: 1000 }, (_, i) => `Room ${i}`)
const show = () => render(<VirtualList label="Rooms" items={items} rowHeight={20} height={100} />)

test('renders only a few rows', () => {
  show()
  expect(screen.getByText('Room 0')).toBeDefined()
  expect(screen.getAllByRole('listitem').length).toBeLessThan(12)
})

test('shows other rows after scrolling', () => {
  show()
  fireEvent.scroll(screen.getByRole('list', { name: 'Rooms' }), { target: { scrollTop: 2000 } })
  expect(screen.getByText('Room 100')).toBeDefined()
  expect(screen.queryByText('Room 0')).toBeNull()
})
