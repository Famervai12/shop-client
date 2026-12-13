import { useState } from 'react'
import { Check, ShoppingCart, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { fmt } from '@/lib/format'
import { discountPct } from '@/lib/pricing'
import { cn } from '@/lib/utils'
import type { Product } from '@/data/products'

type Props = { product: Product; onAdd: (p: Product) => void; onBuy: (p: Product) => void }

export function ProductDetail({ product, onAdd, onBuy }: Props) {
  const [added, setAdded] = useState(false)
  const pct = discountPct(product)

  const add = () => {
    onAdd(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div className="mx-auto flex max-w-xl animate-in fade-in slide-in-from-bottom-4 flex-col gap-4 p-4 duration-300">
      <div className={cn('relative flex h-56 items-center justify-center border-[3px] border-border text-8xl shadow-sm', product.color)}>
        {product.emoji}
        {product.tag && (
          <span className="absolute left-3 top-3 border-2 border-border bg-yellow px-2 text-xs font-extrabold uppercase">{product.tag}</span>
        )}
      </div>

      <div>
        <h2 className="text-2xl font-extrabold">{product.name}</h2>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-2xl font-extrabold">{fmt(product.price)}</span>
          {product.oldPrice && <span className="text-sm text-muted-foreground line-through">{fmt(product.oldPrice)}</span>}
          {pct > 0 && <span className="border-2 border-border bg-pink px-1.5 text-xs font-extrabold">-{pct}%</span>}
        </div>
      </div>

      <Card className="gap-2 p-4 shadow-sm">
        <p>{product.description}</p>
        <ul className="mt-1 grid gap-1.5 text-sm font-medium">
          {product.details.map((d) => (
            <li key={d} className="flex items-center gap-2">
              <Check className="size-4 shrink-0 text-green" strokeWidth={4} /> {d}
            </li>
          ))}
        </ul>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <Button size="lg" variant="outline" onClick={add} className={cn(added && 'bg-green')}>
          {added ? <Check /> : <ShoppingCart />} {added ? 'Added' : 'Add to Cart'}
        </Button>
        <Button size="lg" onClick={() => onBuy(product)}>
          <Zap /> Buy Now
        </Button>
      </div>
    </div>
  )
}
