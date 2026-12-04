import type { Metadata } from 'next'
import { I18nProvider } from '@/lib/i18n'
import { CatalogueView } from '@/components/site/catalogue-view'
import { languageAlternates } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Catalogue: wholesale products from Madagascar',
  description:
    'Wholesale catalogue of products from Madagascar: Bourbon vanilla, cloves, cocoa, pepper, coffee, honey and spices for importers and distributors.',
  alternates: languageAlternates('en', { fr: '/catalogue', en: '/en/catalogue' }),
}

export default function CataloguePage() {
  return (
    <I18nProvider initialLang="en">
      <CatalogueView />
    </I18nProvider>
  )
}
