import { dictionaries } from '@/lib/dictionaries'

export type SeoProduct = {
  slug: string
  name: string
  short: string
  description: string
  details: string[]
  image: string
  alt: string
}

// Slug d'URL (/produits/<slug>) et nom SEO pour chaque produit de dictionaries.ts.
// Ne change pas un slug déjà indexé par Google : l'ancienne URL renverrait une 404.
const seoInfo: Record<string, { slug: string; name: string }> = {
  vanille: { slug: 'vanille-bourbon', name: 'Vanille Bourbon de Madagascar' },
  girofle: { slug: 'girofle', name: 'Girofle de Madagascar' },
  cacao: { slug: 'cacao', name: 'Cacao fin de Madagascar' },
  poivre: { slug: 'poivre', name: 'Poivre de Madagascar' },
  cafe: { slug: 'cafe', name: 'Café vert de Madagascar' },
  miel: { slug: 'miel', name: 'Miel naturel de Madagascar' },
  epices: { slug: 'epices', name: 'Épices de Madagascar' },
  agroalimentaire: {
    slug: 'produits-agroalimentaires',
    name: 'Produits agroalimentaires de Madagascar',
  },
}

/** Slug d'URL d'un produit à partir de son id dans dictionaries.ts. */
export function productSlug(id: string): string {
  return seoInfo[id]?.slug ?? id
}

const fr = dictionaries.fr.products

export const products: SeoProduct[] = fr.list.map((p) => {
  const info = seoInfo[p.id] ?? { slug: p.id, name: `${p.name} de Madagascar` }
  const details = [
    `${fr.labelOrigin} : ${p.origin}`,
    `${fr.labelCharacteristics} : ${p.characteristics}`,
    `${fr.labelUses} : ${p.uses}`,
    `${fr.labelAvailability} : ${p.availability}`,
  ]
  if (p.variants?.length) details.push(`Formats : ${p.variants.join(', ')}`)
  return {
    slug: info.slug,
    name: info.name,
    short: `${info.name} en gros pour importateurs : ${p.tagline.toLowerCase()}. ${p.characteristics}.`,
    description: p.description,
    details,
    image: p.image,
    alt: `${info.name} – ${p.tagline}`,
  }
})
