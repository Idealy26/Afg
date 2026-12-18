import type { MetadataRoute } from 'next'
import { cataloguePath, getProducts, homePath, productPath } from '@/lib/products-seo'
import { contentUpdatedAt, siteUrl } from '@/lib/seo'
import { guidePath, guides, guidesPath } from '@/lib/guides'
import type { Lang } from '@/lib/site-config'

const langs: Lang[] = ['fr', 'en']

/** Une entrée par langue, chacune annonçant sa traduction (hreflang). */
function pair(
  pathFor: (lang: Lang) => string,
  changeFrequency: 'weekly' | 'monthly',
  priority: number,
  lastModified: string = contentUpdatedAt,
): MetadataRoute.Sitemap {
  const languages = {
    fr: `${siteUrl}${pathFor('fr')}`,
    en: `${siteUrl}${pathFor('en')}`,
  }
  return langs.map((lang) => ({
    url: languages[lang],
    lastModified,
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
    ...pair(guidesPath, 'weekly', 0.8),
    ...guides.flatMap((g) => pair((lang) => guidePath(g.id, lang), 'monthly', 0.8, g.updated)),
  ]
}
