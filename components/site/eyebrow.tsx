import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * Petit titre au-dessus des titres de section (« Contact », « Nos produits »…).
 * Le losange doré reprend le motif du bandeau des produits : signature de la marque.
 */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--gold)]',
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 rotate-45 bg-[color:var(--gold)]" />
      {children}
    </span>
  )
}
