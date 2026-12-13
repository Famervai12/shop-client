import { useEffect, useMemo, useState } from 'react'
import { PackageSearch, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Header } from '@/components/Header'
import { ProductCard } from '@/components/ProductCard'
import { CartView } from '@/components/CartView'
import { Checkout } from '@/components/Checkout'
import { products, type Product } from '@/data/products'
import { CartProvider } from '@/components/CartProvider'
import { useCart, type CartItem } from '@/lib/cart-state'
import { initTelegram } from '@/lib/telegram'

type View =
  | { name: 'shop' }
  | { name: 'cart' }
  | { name: 'checkout'; items: CartItem[]; from: 'shop' | 'cart' }
  | { name: 'success'; orderId: string }

function Shop() {
  const { items, dispatch } = useCart()
  const [view, setView] = useState<View>({ name: 'shop' })
  const [query, setQuery] = useState('')

  useEffect(initTelegram, [])
  useEffect(() => window.scrollTo({ top: 0 }), [view.name])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? products.filter((p) => `${p.name} ${p.description}`.toLowerCase().includes(q)) : products
  }, [query])

  const buyNow = (p: Product) => setView({ name: 'checkout', items: [{ product: p, qty: 1 }], from: 'shop' })

  if (view.name === 'success') {
    return (
      <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 p-6 text-center">
        <Card className="animate-in zoom-in-95 fade-in items-center gap-3 bg-green-light p-8 shadow-lg duration-300">
          <div className="text-6xl">🎉</div>
          <h2 className="text-2xl font-extrabold">Order placed!</h2>
          <p className="font-bold">Order #{view.orderId}</p>
          <p className="text-sm">We'll confirm your payment and contact you on Telegram.</p>
          <Button onClick={() => setView({ name: 'shop' })}>Back to shop</Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto min-h-screen max-w-md pb-8">
      {view.name === 'shop' && <Header title="🛍️ Shop" onCart={() => setView({ name: 'cart' })} />}
      {view.name === 'cart' && <Header title="Your cart" onBack={() => setView({ name: 'shop' })} />}
      {view.name === 'checkout' && (
        <Header title="Checkout" onBack={() => setView(view.from === 'cart' ? { name: 'cart' } : { name: 'shop' })} />
      )}

      {view.name === 'shop' && (
        <div className="flex flex-col gap-4 p-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products…"
              className="pl-9"
              type="search"
            />
          </div>
          {filtered.length === 0 ? (
            <div className="flex animate-in fade-in flex-col items-center gap-2 py-12 text-center">
              <PackageSearch className="size-12" />
              <p className="font-bold">No products found</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} onAdd={(x) => dispatch({ type: 'add', product: x })} onBuy={buyNow} />
              ))}
            </div>
          )}
        </div>
      )}

      {view.name === 'cart' && (
        <CartView
          onShop={() => setView({ name: 'shop' })}
          onCheckout={() => setView({ name: 'checkout', items, from: 'cart' })}
        />
      )}

      {view.name === 'checkout' && (
        <Checkout
          items={view.items}
          onDone={(orderId) => {
            if (view.from === 'cart') dispatch({ type: 'clear' })
            setView({ name: 'success', orderId })
          }}
        />
      )}
    </div>
  )
}

export default function App() {
  return (
    <CartProvider>
      <Shop />
    </CartProvider>
  )
}
