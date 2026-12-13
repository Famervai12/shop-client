import { useEffect, useState } from 'react'
import { banners } from '@/data/config'
import { cn } from '@/lib/utils'

export function BannerCarousel({ onOpen }: { onOpen: (productId: string) => void }) {
  const [i, setI] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % banners.length), 4000)
    return () => clearInterval(t)
  }, [i])

  return (
    <div className="relative overflow-hidden border-[3px] border-border shadow-sm">
      <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${i * 100}%)` }}>
        {banners.map((b) => (
          <button
            key={b.id}
            type="button"
            data-slot="plain"
            onClick={() => b.productId && onOpen(b.productId)}
            className={cn('flex w-full shrink-0 items-center justify-between gap-4 p-5 text-left sm:p-8', b.color)}
          >
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-widest">Promo</p>
              <h2 className="text-2xl font-extrabold leading-tight sm:text-4xl">{b.title}</h2>
              <p className="text-sm font-medium sm:text-base">{b.subtitle}</p>
            </div>
            <span className="text-6xl sm:text-8xl">{b.emoji}</span>
          </button>
        ))}
      </div>
      <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
        {banners.map((b, n) => (
          <button
            key={b.id}
            type="button"
            data-slot="plain"
            aria-label={`Slide ${n + 1}`}
            onClick={() => setI(n)}
            className={cn('h-2 min-h-0 border-2 border-border p-0 shadow-none transition-all', n === i ? 'w-6 bg-foreground' : 'w-2 bg-card')}
          />
        ))}
      </div>
    </div>
  )
}
