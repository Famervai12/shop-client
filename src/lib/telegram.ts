type TgUser = {
  id: number
  first_name?: string
  last_name?: string
  username?: string
}

type TgWebApp = {
  initData: string
  initDataUnsafe: { user?: TgUser }
  ready: () => void
  expand: () => void
  openTelegramLink?: (url: string) => void
}

declare global {
  interface Window {
    Telegram?: { WebApp?: TgWebApp }
  }
}

export function initTelegram() {
  const wa = window.Telegram?.WebApp
  wa?.ready()
  wa?.expand()
}

// UI prefill only. Real identity is verified server-side from initData.
export function getTgProfile() {
  const u = window.Telegram?.WebApp?.initDataUnsafe?.user
  return {
    inTelegram: !!u,
    name: [u?.first_name, u?.last_name].filter(Boolean).join(' '),
    username: u?.username ? `@${u.username}` : '',
  }
}

export function getInitData() {
  return window.Telegram?.WebApp?.initData ?? ''
}

export function openTelegramLink(url: string) {
  const wa = window.Telegram?.WebApp
  if (wa?.openTelegramLink) wa.openTelegramLink(url)
  else window.open(url, '_blank', 'noopener')
}
