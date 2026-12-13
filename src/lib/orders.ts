import type { CartItem } from '@/lib/cart-state'

export type OrderPayload = {
  name: string
  telegramUsername: string
  email: string
  password: string
  whatsapp: string
  note: string
  items: CartItem[]
  subtotal: number
  fee: number
  total: number
}

// TODO: replace with POST /api/orders (Cloudflare Worker) that verifies
// Telegram initData, stores the order and notifies the bot.
export async function submitOrder(_order: OrderPayload): Promise<{ id: string }> {
  await new Promise((r) => setTimeout(r, 700))
  return { id: Math.random().toString(36).slice(2, 8).toUpperCase() }
}

// TODO: put your real Binance Pay ID here
export const BINANCE_PAY_ID = 'YOUR_BINANCE_PAY_ID'
