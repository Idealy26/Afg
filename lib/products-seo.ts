import { dictionaries } from '@/lib/dictionaries'
import type { Lang } from '@/lib/site-config'
import { findGuide, guidePath, guidesPath } from '@/lib/guides'

export type SeoProduct = {
  id: string
  slug: string
  name: string
  short: string
  description: string
  details: string[]
  image: string
  alt: string
}

// Slug d'URL et nom SEO de chaque produit de dictionaries.ts, par langue.
// Ne change pas un slug déjà indexé par Google : l'ancienne URL renverrait une 404.
const seoInfo: Record<string, Record<Lang, { slug: string; name: string }>> = {
  vanille: {
    fr: { slug: 'vanille-bourbon', name: 'Vanille Bourbon de Madagascar' },
    en: { slug: 'madagascar-bourbon-vanilla', name: 'Madagascar Bourbon Vanilla' },
  },
  girofle: {
    fr: { slug: 'girofle', name: 'Girofle de Madagascar' },
    en: { slug: 'madagascar-cloves', name: 'Madagascar Cloves' },
  },
  cacao: {
    fr: { slug: 'cacao', name: 'Cacao fin de Madagascar' },
    en: { slug: 'madagascar-fine-cocoa', name: 'Madagascar Fine Cocoa Beans' },
  },
  poivre: {
    fr: { slug: 'poivre', name: 'Poivre de Madagascar' },
    en: { slug: 'madagascar-pepper', name: 'Madagascar Pepper' },
  },
  cafe: {
    fr: { slug: 'cafe', name: 'Café vert de Madagascar' },
    en: { slug: 'madagascar-green-coffee', name: 'Madagascar Green Coffee' },
  },
  miel: {
    fr: { slug: 'miel', name: 'Miel naturel de Madagascar' },
    en: { slug: 'madagascar-honey', name: 'Madagascar Natural Honey' },
  },
  epices: {
    fr: { slug: 'epices', name: 'Épices de Madagascar' },
    en: { slug: 'madagascar-spices', name: 'Madagascar Spices' },
  },
  agroalimentaire: {
    fr: { slug: 'produits-agroalimentaires', name: 'Produits agroalimentaires de Madagascar' },
    en: { slug: 'madagascar-food-products', name: 'Madagascar Food Products' },
  },
}

function info(id: string, lang: Lang, fallbackName: string) {
  return (
    seoInfo[id]?.[lang] ?? {
      slug: id,
      name: lang === 'en' ? `Madagascar ${fallbackName}` : `${fallbackName} de Madagascar`,
    }
  )
}

// ---- Chemins d'URL ----

export function homePath(lang: Lang): string {
  return lang === 'en' ? '/en' : '/'
}

export function cataloguePath(lang: Lang): string {
  return lang === 'en' ? '/en/catalogue' : '/catalogue'
}

export function productPath(id: string, lang: Lang): string {
  const name = dictionaries[lang].products.list.find((p) => p.id === id)?.name ?? id
  const { slug } = info(id, lang, name)
  return lang === 'en' ? `/en/products/${slug}` : `/produits/${slug}`
}

// ---- Fiches produits ----

export function getProducts(lang: Lang): SeoProduct[] {
  const dict = dictionaries[lang].products
  const sep = lang === 'en' ? ': ' : ' : '
  return dict.list.map((p) => {
    const { slug, name } = info(p.id, lang, p.name)
    const details = [
      `${dict.labelOrigin}${sep}${p.origin}`,
      `${dict.labelCharacteristics}${sep}${p.characteristics}`,
      `${dict.labelUses}${sep}${p.uses}`,
      `${dict.labelAvailability}${sep}${p.availability}`,
    ]
    if (p.variants?.length) details.push(`Formats${sep}${p.variants.join(', ')}`)
    const short =
      lang === 'en'
        ? `${name} wholesale for importers: ${p.tagline.toLowerCase()}. ${p.characteristics}.`
        : `${name} en gros pour importateurs : ${p.tagline.toLowerCase()}. ${p.characteristics}.`
    return {
      id: p.id,
      slug,
      name,
      short,
      description: p.description,
      details,
      image: p.image,
      alt: `${name}, ${p.tagline.toLowerCase()}`,
    }
  })
}

/** Fiches françaises (utilisées par le sitemap et les anciennes importations). */
export const products: SeoProduct[] = getProducts('fr')

export function findProduct(lang: Lang, slug: string): SeoProduct | undefined {
  return getProducts(lang).find((p) => p.slug === slug)
}

/** Adresse équivalente dans l'autre langue, pour le bouton FR / EN. */
export function counterpartPath(pathname: string, target: Lang): string {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/' || path === '/en') return homePath(target)
  if (path === '/catalogue' || path === '/en/catalogue') return cataloguePath(target)
  if (path === '/guides' || path === '/en/guides') return guidesPath(target)
  const g = path.match(/^\/(?:en\/)?guides\/([^/]+)$/)
  if (g) {
    const guide = findGuide(path.startsWith('/en/') ? 'en' : 'fr', g[1])
    if (guide) return guidePath(guide.id, target)
  }
  const m = path.match(/^\/(?:produits|en\/products)\/([^/]+)$/)
  if (m) {
    const from: Lang = path.startsWith('/en/') ? 'en' : 'fr'
    const product = findProduct(from, m[1])
    if (product) return productPath(product.id, target)
  }
  return homePath(target)
}
