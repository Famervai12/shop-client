import { FEE } from '@/data/config'
import type { Product } from '@/data/products'

const round2 = (n: number) => Math.round(n * 100) / 100

export function calcFee(subtotal: number) {
  if (subtotal <= 0) return 0
  return round2((subtotal * FEE.percent) / 100 + FEE.flat)
}

export function discountPct(p: Product) {
  return p.oldPrice && p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0
}
