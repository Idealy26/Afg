import { Analytics } from '@vercel/analytics/next'
import { Fraunces, Inter } from 'next/font/google'
import type { Lang } from '@/lib/site-config'
import { jsonLdHtml, siteJsonLd } from '@/lib/seo'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz'],
})

/** Balises <html> et <body> communes aux deux langues. */
export function RootDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`light ${inter.variable} ${fraunces.variable} bg-background`}>
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(siteJsonLd(lang))} />

        {children}

        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
