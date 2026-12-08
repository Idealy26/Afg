'use client'

import { useI18n } from '@/lib/i18n'

/** Bandeau défilant des filières, sous le hero : signature visuelle de la marque. */
export function ProductMarquee() {
  const { t } = useI18n()
  const items = t.products.list.map((p) => p.name)

  const track = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((name) => (
        <li key={name} className="flex items-center">
          <span className="px-6 font-serif text-xl italic text-cream sm:px-8 sm:text-2xl">{name}</span>
          <span className="size-1.5 rotate-45 bg-[color:var(--gold)]" />
        </li>
      ))}
    </ul>
  )

  return (
    <div className="relative overflow-hidden border-y border-[color:var(--gold)]/20 bg-cocoa py-5">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {track(false)}
        {track(true)}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-cocoa to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-cocoa to-transparent" />
    </div>
  )
}
