export type Product = {
  id: string
  name: string
  description: string
  details: string[]
  price: number // USDT
  oldPrice?: number
  emoji: string
  color: string // tailwind bg class
  tag?: string
}

export const products: Product[] = [
  { id: 'stream-1m', name: 'Streaming Pass', description: '1 month premium streaming access.', details: ['HD & 4K streaming', 'Multiple profiles', 'Instant delivery'], price: 4.99, oldPrice: 6.99, emoji: '🎬', color: 'bg-pink-light', tag: 'Popular' },
  { id: 'music-1m', name: 'Music Plan', description: 'Ad-free music, 1 month.', details: ['No ads', 'Offline listening', 'Instant delivery'], price: 3.49, emoji: '🎧', color: 'bg-green-light' },
  { id: 'ai-pro', name: 'AI Chat Pro', description: 'Pro AI assistant, 1 month.', details: ['Faster responses', 'Priority access', 'Instant delivery'], price: 9.99, oldPrice: 12.99, emoji: '🤖', color: 'bg-blue-light', tag: 'New' },
  { id: 'design-suite', name: 'Design Suite', description: 'Pro design tools, 1 month.', details: ['Premium templates', 'Brand kit', 'Instant delivery'], price: 2.99, emoji: '🎨', color: 'bg-yellow-light' },
  { id: 'vpn-1y', name: 'VPN 1 Year', description: 'Fast private VPN, 12 months.', details: ['Unlimited bandwidth', 'Many server locations', '12 months validity'], price: 5.99, oldPrice: 8.99, emoji: '🛡️', color: 'bg-cyan/40' },
  { id: 'stars-pack', name: 'Stars Pack', description: '500 Telegram Stars bundle.', details: ['500 Stars', 'Sent to your Telegram', 'Fast delivery'], price: 7.5, emoji: '⭐', color: 'bg-purple/40' },
  { id: 'cloud-100', name: 'Cloud 100GB', description: '100GB cloud storage, 1 month.', details: ['100GB space', 'Sync across devices', 'Instant delivery'], price: 1.99, emoji: '☁️', color: 'bg-blue-light' },
  { id: 'game-pass', name: 'Gaming Pass', description: 'Game library access, 1 month.', details: ['Large game library', 'New titles monthly', 'Instant delivery'], price: 6.49, oldPrice: 7.99, emoji: '🎮', color: 'bg-orange/40' },
]
