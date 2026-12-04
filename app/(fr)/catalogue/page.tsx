import type { Metadata } from 'next'
import { I18nProvider } from '@/lib/i18n'
import { CatalogueView } from '@/components/site/catalogue-view'
import { languageAlternates } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Catalogue : produits locaux de Madagascar',
  description:
    'Catalogue de produits locaux de Madagascar : vanille Bourbon, girofle, cacao, poivre, café, miel et épices en gros pour importateurs.',
  alternates: languageAlternates('fr', { fr: '/catalogue', en: '/en/catalogue' }),
}

export default function CataloguePage() {
  return (
    <I18nProvider initialLang="fr">
      <CatalogueView />
    </I18nProvider>
  )
}
