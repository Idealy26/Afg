'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useI18n } from '@/lib/i18n'
import { counterpartPath } from '@/lib/products-seo'
import { cn } from '@/lib/utils'
import type { Lang } from '@/lib/site-config'

export function LanguageToggle({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useI18n()
  const pathname = usePathname()
  const router = useRouter()

  // Chaque langue a sa propre adresse (/ et /en) : changer de langue = changer de page.
  const choose = (opt: Lang) => {
    if (opt === lang) return
    window.localStorage.setItem('afg-lang', opt)
    const target = counterpartPath(pathname ?? '/', opt)
    if (target === pathname) setLang(opt)
    else router.push(target + window.location.hash)
  }
  const options: Lang[] = ['fr', 'en']

  return (
    <div
      role="group"
      aria-label="Langue / Language"
      className={cn(
        'flex items-center rounded-full border p-0.5 text-xs font-semibold',
        dark ? 'border-cream/25 text-cream' : 'border-border text-muted-foreground',
      )}
    >
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => choose(opt)}
          aria-pressed={lang === opt}
          className={cn(
            'rounded-full px-2.5 py-1 uppercase tracking-wider transition-colors',
            lang === opt
              ? dark
                ? 'bg-cream text-primary'
                : 'bg-primary text-primary-foreground'
              : 'hover:opacity-80',
          )}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}
