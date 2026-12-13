export type Product = {
  id: string
  name: string
  description: string
  price: number // USDT
  emoji: string
  color: string // tailwind bg class
  tag?: string
}

export const products: Product[] = [
  { id: 'stream-1m', name: 'Streaming Pass', description: '1 month premium streaming access.', price: 4.99, emoji: '🎬', color: 'bg-pink-light', tag: 'Popular' },
  { id: 'music-1m', name: 'Music Plan', description: 'Ad-free music, 1 month.', price: 3.49, emoji: '🎧', color: 'bg-green-light' },
  { id: 'ai-pro', name: 'AI Chat Pro', description: 'Pro AI assistant, 1 month.', price: 9.99, emoji: '🤖', color: 'bg-blue-light', tag: 'New' },
  { id: 'design-suite', name: 'Design Suite', description: 'Pro design tools, 1 month.', price: 2.99, emoji: '🎨', color: 'bg-yellow-light' },
  { id: 'vpn-1y', name: 'VPN 1 Year', description: 'Fast private VPN, 12 months.', price: 5.99, emoji: '🛡️', color: 'bg-cyan/40' },
  { id: 'stars-pack', name: 'Stars Pack', description: '500 Telegram Stars bundle.', price: 7.5, emoji: '⭐', color: 'bg-purple/40' },
]
