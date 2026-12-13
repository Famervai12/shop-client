import { useState } from 'react'
import { Check, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { fmtShort } from '@/lib/format'
import { discountPct } from '@/lib/pricing'
import { cn } from '@/lib/utils'
import type { Product } from '@/data/products'

type Props = {
  product: Product
  index: number
  onOpen: (p: Product) => void
  onAdd: (p: Product) => void
  onBuy: (p: Product) => void
}

export function ProductCard({ product, index, onOpen, onAdd, onBuy }: Props) {
  const [added, setAdded] = useState(false)
  const pct = discountPct(product)

  const add = () => {
    onAdd(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <Card
      className="animate-in fade-in slide-in-from-bottom-3 gap-0 border-2 p-0 shadow-sm transition-all duration-300 fill-mode-both hover:-translate-y-1 hover:shadow-lg"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <button type="button" data-slot="plain" onClick={() => onOpen(product)} className="flex flex-1 flex-col text-left">
        <div className={cn('relative flex aspect-square items-center justify-center border-b-2 border-border text-3xl sm:text-6xl', product.color)}>
          {product.emoji}
          {pct > 0 && (
            <span className="absolute left-0 top-0 border-b-2 border-r-2 border-border bg-pink px-1 text-[9px] font-extrabold sm:text-xs">
              -{pct}%
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-0.5 p-1.5 sm:p-3">
          <h3 className="line-clamp-2 text-[11px] font-extrabold leading-tight sm:text-sm">{product.name}</h3>
          <p className="text-xs font-extrabold sm:text-base">{fmtShort(product.price)}</p>
          {product.oldPrice && (
            <p className="text-[10px] text-muted-foreground line-through sm:text-xs">{fmtShort(product.oldPrice)}</p>
          )}
        </div>
      </button>
      <div className="grid grid-cols-2 gap-1 p-1.5 pt-0 sm:gap-2 sm:p-3 sm:pt-0">
        <Button size="sm" variant="outline" onClick={add} aria-label="Add to cart" className={cn('h-7 px-0 shadow-none sm:h-9', added && 'bg-green')}>
          {added ? <Check /> : <ShoppingCart />}
        </Button>
        <Button size="sm" onClick={() => onBuy(product)} className="h-7 px-0 text-[11px] shadow-none sm:h-9 sm:text-sm">
          Buy
        </Button>
      </div>
    </Card>
  )
}
