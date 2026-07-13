// Node/Express + TypeScript portfolio API (build variant 4)

export interface Portfolio {
  id: number
  name: string
  tags?: string
}

const items: Portfolio[] = []
let seq = 0

export function all(): Portfolio[] {
  return items
}

export function add(name: string): Portfolio {
  const item: Portfolio = { id: ++seq, name }
  items.push(item)
  return item
}
