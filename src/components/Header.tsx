import { ArrowLeft, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart-state'

type Props = { title: string; onBack?: () => void; onCart?: () => void }

export function Header({ title, onBack, onCart }: Props) {
  const { count } = useCart()
  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 border-b-[3px] border-border bg-primary px-4 py-3">
      {onBack && (
        <Button size="icon" variant="outline" onClick={onBack} aria-label="Back">
          <ArrowLeft />
        </Button>
      )}
      <h1 className="flex-1 truncate text-xl font-extrabold tracking-tight">{title}</h1>
      {onCart && (
        <Button size="icon" variant="outline" onClick={onCart} className="relative" aria-label="Cart">
          <ShoppingCart />
          {count > 0 && (
            <span
              key={count}
              className="absolute -right-2 -top-2 flex size-5 animate-in zoom-in items-center justify-center border-2 border-border bg-pink text-[11px] font-extrabold duration-200"
            >
              {count}
            </span>
          )}
        </Button>
      )}
    </header>
  )
}
