import { useState, type FormEvent } from 'react'
import { Check, Copy, Loader2, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { FEE, SUPPORT_USERNAME } from '@/data/config'
import type { CartItem } from '@/lib/cart-state'
import { fmt } from '@/lib/format'
import { calcFee } from '@/lib/pricing'
import { getTgProfile, openTelegramLink } from '@/lib/telegram'
import { BINANCE_PAY_ID, submitOrder } from '@/lib/orders'

type Props = { items: CartItem[]; onDone: (orderId: string) => void }

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1 text-sm font-bold">
      {label}
      {children}
    </label>
  )
}

export function Checkout({ items, onDone }: Props) {
  const tg = getTgProfile()
  const subtotal = items.reduce((s, i) => s + i.qty * i.product.price, 0)
  const fee = calcFee(subtotal)
  const total = subtotal + fee
  const [form, setForm] = useState({
    name: tg.name,
    telegramUsername: tg.username,
    email: '',
    password: '',
    whatsapp: '',
    note: '',
  })
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(BINANCE_PAY_ID)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* clipboard unavailable */
    }
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const { id } = await submitOrder({ ...form, items, subtotal, fee, total })
      onDone(id)
    } catch {
      setError('Could not place the order. Please try again.')
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto flex max-w-xl animate-in fade-in slide-in-from-bottom-4 flex-col gap-4 p-4 duration-300">
      <Card className="gap-2 p-4 shadow-sm">
        <h2 className="font-extrabold">Order summary</h2>
        {items.map(({ product, qty }) => (
          <div key={product.id} className="flex justify-between text-sm">
            <span>{product.emoji} {product.name} × {qty}</span>
            <span className="font-bold">{fmt(product.price * qty)}</span>
          </div>
        ))}
        <div className="mt-1 flex justify-between border-t-[3px] border-border pt-2 text-sm">
          <span>Subtotal</span>
          <span className="font-bold">{fmt(subtotal)}</span>
        </div>
        {fee > 0 && (
          <div className="flex justify-between text-sm">
            <span>{FEE.label}</span>
            <span className="font-bold">{fmt(fee)}</span>
          </div>
        )}
        <div className="flex justify-between text-lg font-extrabold">
          <span>Total to pay</span>
          <span>{fmt(total)}</span>
        </div>
      </Card>

      <Card className="gap-3 p-4 shadow-sm">
        <h2 className="font-extrabold">Order info</h2>
        <Field label="Name">
          <Input required value={form.name} onChange={set('name')} placeholder="Your name" readOnly={!!tg.name} />
        </Field>
        <Field label="Telegram username">
          <Input required value={form.telegramUsername} onChange={set('telegramUsername')} placeholder="@username" readOnly={!!tg.username} />
        </Field>
        <Field label="Email">
          <Input required type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" />
        </Field>
        <Field label="Password">
          <Input required type="password" value={form.password} onChange={set('password')} placeholder="Password" autoComplete="new-password" />
        </Field>
        <Field label="WhatsApp number (emergency contact)">
          <Input required type="tel" value={form.whatsapp} onChange={set('whatsapp')} placeholder="+8801XXXXXXXXX" autoComplete="tel" />
        </Field>
        <Field label="Anything you want to tell us? (optional)">
          <Textarea value={form.note} onChange={set('note')} placeholder="Your message…" />
        </Field>
      </Card>

      <Card className="gap-3 bg-blue-light p-4 shadow-sm">
        <h2 className="font-extrabold">Need help?</h2>
        <p className="text-sm">Questions about your order? Message our support on Telegram.</p>
        <Button type="button" variant="outline" onClick={() => openTelegramLink(`https://t.me/${SUPPORT_USERNAME}`)}>
          <MessageCircle /> Support @{SUPPORT_USERNAME}
        </Button>
      </Card>

      <Card className="gap-3 bg-yellow-light p-4 shadow-sm">
        <h2 className="font-extrabold">Payment · Binance Pay</h2>
        <p className="text-sm">
          Send <b>{fmt(total)}</b> to this Binance Pay ID, then place your order.
        </p>
        <div className="flex items-center gap-2">
          <code className="flex-1 truncate border-[3px] border-border bg-card px-3 py-2 text-sm font-bold">{BINANCE_PAY_ID}</code>
          <Button type="button" size="icon" variant="outline" onClick={copy} aria-label="Copy Pay ID">
            {copied ? <Check /> : <Copy />}
          </Button>
        </div>
      </Card>

      {error && <p className="font-bold text-destructive">{error}</p>}
      <Button type="submit" size="lg" disabled={busy}>
        {busy && <Loader2 className="animate-spin" />}
        {busy ? 'Placing order…' : `Place order · ${fmt(total)}`}
      </Button>
    </form>
  )
}
