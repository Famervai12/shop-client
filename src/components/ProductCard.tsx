import { useState } from 'react'
import { Check, ShoppingCart, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { fmt } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Product } from '@/data/products'

type Props = {
  product: Product
  index: number
  onAdd: (p: Product) => void
  onBuy: (p: Product) => void
}

export function ProductCard({ product, index, onAdd, onBuy }: Props) {
  const [added, setAdded] = useState(false)

  const add = () => {
    onAdd(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <Card
      className="animate-in fade-in slide-in-from-bottom-3 gap-0 p-0 shadow-sm transition-all duration-300 fill-mode-both hover:-translate-y-1 hover:shadow-lg"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className={cn('relative flex h-28 items-center justify-center border-b-[3px] border-border text-5xl', product.color)}>
        <span className="transition-transform duration-300 group-hover:scale-110">{product.emoji}</span>
        {product.tag && (
          <span className="absolute left-2 top-2 border-2 border-border bg-yellow px-1.5 text-[10px] font-extrabold uppercase">
            {product.tag}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <h3 className="font-extrabold leading-tight">{product.name}</h3>
        <p className="flex-1 text-xs text-muted-foreground">{product.description}</p>
        <p className="mt-1 text-lg font-extrabold">{fmt(product.price)}</p>
        <div className="mt-2 grid gap-2">
          <Button size="sm" variant="outline" onClick={add} className={cn(added && 'bg-green')}>
            {added ? <Check /> : <ShoppingCart />}
            {added ? 'Added' : 'Add to Cart'}
          </Button>
          <Button size="sm" onClick={() => onBuy(product)}>
            <Zap /> Buy Now
          </Button>
        </div>
      </div>
    </Card>
  )
}
