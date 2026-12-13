import { createContext, useContext } from 'react'
import type { Product } from '@/data/products'

export type CartItem = { product: Product; qty: number }

type Action =
  | { type: 'add'; product: Product }
  | { type: 'inc'; id: string }
  | { type: 'dec'; id: string }
  | { type: 'remove'; id: string }
  | { type: 'clear' }

export function reducer(state: CartItem[], a: Action): CartItem[] {
  switch (a.type) {
    case 'add': {
      const found = state.find((i) => i.product.id === a.product.id)
      return found
        ? state.map((i) => (i === found ? { ...i, qty: i.qty + 1 } : i))
        : [...state, { product: a.product, qty: 1 }]
    }
    case 'inc':
      return state.map((i) => (i.product.id === a.id ? { ...i, qty: i.qty + 1 } : i))
    case 'dec':
      return state
        .map((i) => (i.product.id === a.id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    case 'remove':
      return state.filter((i) => i.product.id !== a.id)
    case 'clear':
      return []
  }
}

export type Ctx = {
  items: CartItem[]
  count: number
  total: number
  dispatch: React.Dispatch<Action>
}

export const CartContext = createContext<Ctx | null>(null)

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}

