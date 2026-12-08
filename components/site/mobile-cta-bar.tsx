'use client'

import { useEffect, useState } from 'react'
import { FileText, MessageCircle } from 'lucide-react'
import { useI18n } from '@/lib/i18n'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

/**
 * Barre d'action fixe en bas de l'écran sur mobile : devis + WhatsApp toujours
 * à portée de pouce. Masquée en haut de page et quand la section contact est visible.
 */
export function MobileCtaBar() {
  const { t } = useI18n()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const contact = document.getElementById('contact')
    let contactInView = false

    const update = () => setVisible(window.scrollY > 500 && !contactInView)

    const observer = contact
      ? new IntersectionObserver(([entry]) => {
          contactInView = entry.isIntersecting
          update()
        })
      : null
    if (contact && observer) observer.observe(contact)

    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      observer?.disconnect()
    }
  }, [])

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 sm:hidden',
        visible ? 'translate-y-0' : 'translate-y-full',
      )}
      aria-hidden={!visible}
    >
      <div className="flex gap-3">
        <a
          href="#contact"
          tabIndex={visible ? 0 : -1}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
        >
          <FileText className="size-4" />
          {t.nav.quote}
        </a>
        <a
          href={`https://wa.me/${siteConfig.whatsapp.replace(/[^\d]/g, '')}`}
          target="_blank"
          rel="noreferrer"
          tabIndex={visible ? 0 : -1}
          aria-label={t.floating.whatsapp}
          className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-5 py-3 text-white"
        >
          <MessageCircle className="size-5" />
        </a>
      </div>
    </div>
  )
}
