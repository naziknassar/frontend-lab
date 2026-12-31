// DRILL 03 (15 min): render only the rows you can see (plus `overscan`
// above and below). The scroll box is a list named `label`.
export type VirtualListProps = {
  label: string
  items: string[]
  rowHeight: number
  height: number
  overscan?: number
}

export function VirtualList({ label }: VirtualListProps) {
  return <div role="list" aria-label={label} /> // TODO
}
