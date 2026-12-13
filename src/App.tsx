import { useEffect, useMemo, useState } from 'react'
import { PackageSearch, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { BannerCarousel } from '@/components/BannerCarousel'
import { CartProvider } from '@/components/CartProvider'
import { CartView } from '@/components/CartView'
import { Checkout } from '@/components/Checkout'
import { Header } from '@/components/Header'
import { ProductCard } from '@/components/ProductCard'
import { ProductDetail } from '@/components/ProductDetail'
import { SHOP_NAME } from '@/data/config'
import { products, type Product } from '@/data/products'
import { useCart, type CartItem } from '@/lib/cart-state'
import { initTelegram } from '@/lib/telegram'

type View =
  | { name: 'shop' }
  | { name: 'product'; id: string }
  | { name: 'cart' }
  | { name: 'checkout'; items: CartItem[]; fromCart: boolean }
  | { name: 'success'; orderId: string }

function Shop() {
  const { items, dispatch } = useCart()
  const [stack, setStack] = useState<View[]>([{ name: 'shop' }])
  const [query, setQuery] = useState('')
  const view = stack[stack.length - 1]

  const go = (v: View) => setStack((s) => [...s, v])
  const back = () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s))
  const reset = () => setStack([{ name: 'shop' }])

  const viewKey = view.name === 'product' ? `product-${view.id}` : view.name
  useEffect(() => {
    initTelegram()
  }, [])
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [viewKey])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? products.filter((p) => `${p.name} ${p.description}`.toLowerCase().includes(q)) : products
  }, [query])

  const add = (p: Product) => dispatch({ type: 'add', product: p })
  const buyNow = (p: Product) => go({ name: 'checkout', items: [{ product: p, qty: 1 }], fromCart: false })
  const openProduct = (id: string) => go({ name: 'product', id })
  const openCart = () => go({ name: 'cart' })

  if (view.name === 'success') {
    return (
      <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 p-6 text-center">
        <Card className="animate-in zoom-in-95 fade-in items-center gap-3 bg-green-light p-8 shadow-lg duration-300">
          <div className="text-6xl">🎉</div>
          <h2 className="text-2xl font-extrabold">Order placed!</h2>
          <p className="font-bold">Order #{view.orderId}</p>
          <p className="text-sm">We'll confirm your payment and contact you on Telegram.</p>
          <Button onClick={reset}>Back to shop</Button>
        </Card>
      </div>
    )
  }

  const product = view.name === 'product' ? products.find((p) => p.id === view.id) : undefined

  return (
    <div className="mx-auto min-h-screen max-w-5xl pb-8">
      {view.name === 'shop' && <Header title={`🛍️ ${SHOP_NAME}`} onCart={openCart} />}
      {view.name === 'product' && <Header title={product?.name ?? 'Product'} onBack={back} onCart={openCart} />}
      {view.name === 'cart' && <Header title="Your cart" onBack={back} />}
      {view.name === 'checkout' && <Header title="Checkout" onBack={back} />}

      {view.name === 'shop' && (
        <div className="flex flex-col gap-4 p-3 sm:p-4">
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

          {!query.trim() && <BannerCarousel onOpen={openProduct} />}

          {filtered.length === 0 ? (
            <div className="flex animate-in fade-in flex-col items-center gap-2 py-12 text-center">
              <PackageSearch className="size-12" />
              <p className="font-bold">No products found</p>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-1.5 sm:gap-4">
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} onOpen={(x) => openProduct(x.id)} onAdd={add} onBuy={buyNow} />
              ))}
            </div>
          )}
        </div>
      )}

      {view.name === 'product' &&
        (product ? (
          <ProductDetail product={product} onAdd={add} onBuy={buyNow} />
        ) : (
          <p className="p-6 text-center font-bold">Product not found</p>
        ))}

      {view.name === 'cart' && (
        <CartView onShop={reset} onCheckout={() => go({ name: 'checkout', items, fromCart: true })} />
      )}

      {view.name === 'checkout' && (
        <Checkout
          items={view.items}
          onDone={(orderId) => {
            if (view.fromCart) dispatch({ type: 'clear' })
            setStack([{ name: 'success', orderId }])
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
