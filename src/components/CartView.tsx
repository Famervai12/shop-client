import { Minus, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useCart } from '@/lib/cart-state'
import { fmt } from '@/lib/format'

export function CartView({ onCheckout, onShop }: { onCheckout: () => void; onShop: () => void }) {
  const { items, total, dispatch } = useCart()

  if (items.length === 0) {
    return (
      <div className="flex animate-in fade-in flex-col items-center gap-4 p-10 text-center duration-300">
        <div className="text-6xl">🛒</div>
        <p className="font-bold">Your cart is empty</p>
        <Button onClick={onShop}>Browse products</Button>
      </div>
    )
  }

  return (
    <div className="mx-auto flex max-w-xl animate-in fade-in slide-in-from-right-4 flex-col gap-3 p-4 duration-300">
      {items.map(({ product, qty }) => (
        <Card key={product.id} className="flex-row items-center gap-3 p-3 shadow-sm">
          <div className={`flex size-14 shrink-0 items-center justify-center border-[3px] border-border text-3xl ${product.color}`}>
            {product.emoji}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-extrabold">{product.name}</p>
            <p className="text-sm">{fmt(product.price * qty)}</p>
            <div className="mt-1 flex items-center gap-2">
              <Button size="sm" variant="outline" className="size-7 px-0" onClick={() => dispatch({ type: 'dec', id: product.id })}>
                <Minus />
              </Button>
              <span className="w-5 text-center font-bold">{qty}</span>
              <Button size="sm" variant="outline" className="size-7 px-0" onClick={() => dispatch({ type: 'inc', id: product.id })}>
                <Plus />
              </Button>
            </div>
          </div>
          <Button size="icon" variant="ghost" onClick={() => dispatch({ type: 'remove', id: product.id })} aria-label="Remove">
            <Trash2 />
          </Button>
        </Card>
      ))}
      <Card className="gap-3 bg-yellow-light p-4">
        <div className="flex justify-between text-lg font-extrabold">
          <span>Subtotal</span>
          <span>{fmt(total)}</span>
        </div>
        <Button size="lg" onClick={onCheckout}>Checkout</Button>
      </Card>
    </div>
  )
}
