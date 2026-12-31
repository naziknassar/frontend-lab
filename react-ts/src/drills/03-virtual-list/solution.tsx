import { useState } from 'react'

export type VirtualListProps = {
  label: string
  items: string[]
  rowHeight: number
  height: number
  overscan?: number
}

export function VirtualList({ label, items, rowHeight, height, overscan = 2 }: VirtualListProps) {
  const [scrollTop, setScrollTop] = useState(0)
  const start = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan)
  const end = Math.min(items.length, Math.ceil((scrollTop + height) / rowHeight) + overscan)

  return (
    <div
      role="list"
      aria-label={label}
      tabIndex={0}
      style={{ height, overflow: 'auto' }}
      onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
    >
      <div style={{ height: items.length * rowHeight, position: 'relative' }}>
        {items.slice(start, end).map((item, index) => (
          <div
            key={start + index}
            role="listitem"
            aria-posinset={start + index + 1}
            aria-setsize={items.length}
            style={{ position: 'absolute', top: (start + index) * rowHeight, height: rowHeight }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}
