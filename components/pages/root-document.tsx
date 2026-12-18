import { Analytics } from '@vercel/analytics/next'
import { Bodoni_Moda, Hanken_Grotesk } from 'next/font/google'
import type { Lang } from '@/lib/site-config'
import { jsonLdHtml, siteJsonLd } from '@/lib/seo'

// Textes : Hanken Grotesk, sobre et lisible.
const body = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

// Titres : Bodoni Moda, didone élégante (italique pour les accents dorés).
const display = Bodoni_Moda({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  style: ['normal', 'italic'],
  axes: ['opsz'],
})

/** Balises <html> et <body> communes aux deux langues. */
export function RootDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`light ${body.variable} ${display.variable} bg-background`}>
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(siteJsonLd(lang))} />

        {children}

        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
