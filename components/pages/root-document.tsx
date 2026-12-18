import { Analytics } from '@vercel/analytics/next'
import { Bricolage_Grotesque, Figtree } from 'next/font/google'
import type { Lang } from '@/lib/site-config'
import { jsonLdHtml, siteJsonLd } from '@/lib/seo'
import { langScrollRestoreScript } from '@/lib/lang-scroll'

// Textes : Figtree, claire et chaleureuse.
const body = Figtree({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

// Titres : Bricolage Grotesque, moderne et pleine de caractère (pas d'italique).
const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  axes: ['opsz'],
})

/** Balises <html> et <body> communes aux deux langues. */
export function RootDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`light ${body.variable} ${display.variable} bg-background`}>
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(siteJsonLd(lang))} />

        {children}

        <script dangerouslySetInnerHTML={{ __html: langScrollRestoreScript }} />

        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
