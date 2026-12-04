import type { Metadata } from 'next'
import { HomePage } from '@/components/pages/home-page'
import { languageAlternates } from '@/lib/seo'

export const metadata: Metadata = {
  alternates: languageAlternates('en', { fr: '/', en: '/en' }),
  openGraph: { url: '/en' },
}

export default function Page() {
  return <HomePage lang="en" />
}
