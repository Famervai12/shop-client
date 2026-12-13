// Shop-wide settings. The admin panel will manage these later.
export const SHOP_NAME = 'Famby Store'
export const SUPPORT_USERNAME = 'YOUR_SUPPORT_USERNAME' // Telegram username, without @
export const FEE = { label: 'Service fee', percent: 0, flat: 0 } // set > 0 to charge a fee

export type Banner = {
  id: string
  title: string
  subtitle: string
  emoji: string
  color: string
  productId?: string
}

export const banners: Banner[] = [
  { id: 'launch', title: 'Launch Sale', subtitle: 'Up to 30% off selected plans', emoji: '🔥', color: 'bg-pink', productId: 'stream-1m' },
  { id: 'ai', title: 'AI Chat Pro', subtitle: 'Now available. Grab it today', emoji: '🤖', color: 'bg-blue', productId: 'ai-pro' },
  { id: 'vpn', title: 'VPN 1 Year', subtitle: 'Stay private, save big', emoji: '🛡️', color: 'bg-green', productId: 'vpn-1y' },
]
