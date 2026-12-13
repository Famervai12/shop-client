import { useMemo, useReducer, type ReactNode } from 'react'
import { CartContext, reducer } from '@/lib/cart-state'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, [])
  const value = useMemo(
    () => ({
      items,
      dispatch,
      count: items.reduce((s, i) => s + i.qty, 0),
      total: items.reduce((s, i) => s + i.qty * i.product.price, 0),
    }),
    [items],
  )
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
