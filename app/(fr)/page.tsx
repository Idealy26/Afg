import type { Metadata } from 'next'
import { HomePage } from '@/components/pages/home-page'
import { languageAlternates } from '@/lib/seo'

export const metadata: Metadata = {
  alternates: languageAlternates('fr', { fr: '/', en: '/en' }),
  openGraph: { url: '/' },
}

export default function Page() {
  return <HomePage lang="fr" />
}
