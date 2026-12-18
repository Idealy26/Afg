import type { MetadataRoute } from 'next'
import { cataloguePath, getProducts, homePath, productPath } from '@/lib/products-seo'
import { contentUpdatedAt, siteUrl } from '@/lib/seo'
import type { Lang } from '@/lib/site-config'

const langs: Lang[] = ['fr', 'en']

/** Une entrée par langue, chacune annonçant sa traduction (hreflang). */
function pair(
  pathFor: (lang: Lang) => string,
  changeFrequency: 'weekly' | 'monthly',
  priority: number,
): MetadataRoute.Sitemap {
  const languages = {
    fr: `${siteUrl}${pathFor('fr')}`,
    en: `${siteUrl}${pathFor('en')}`,
  }
  return langs.map((lang) => ({
    url: languages[lang],
    lastModified: contentUpdatedAt,
    changeFrequency,
    priority,
    alternates: { languages },
  }))
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pair(homePath, 'weekly', 1),
    ...pair(cataloguePath, 'weekly', 0.8),
    ...getProducts('fr').flatMap((p) => pair((lang) => productPath(p.id, lang), 'monthly', 0.9)),
  ]
}
