import { dictionaries } from '@/lib/dictionaries'
import { cataloguePath, getProducts, homePath, productPath } from '@/lib/products-seo'
import { siteUrl } from '@/lib/seo'
import { siteConfig } from '@/lib/site-config'
import { guidePath, guides, guidesPath } from '@/lib/guides'

// Résumé du site pour les assistants IA (convention llms.txt : https://llmstxt.org).
// Généré à partir des mêmes données que le site : il reste à jour automatiquement.
export const dynamic = 'force-static'

export function GET() {
  const en = getProducts('en')
  const fr = getProducts('fr')
  const enList = dictionaries.en.products.list
  const faq = dictionaries.en.faq.items

  const productLines = en.map((p) => {
    const d = enList.find((x) => x.id === p.id)
    const frName = fr.find((x) => x.id === p.id)?.name
    const parts = [
      d?.origin && `origin: ${d.origin}`,
      d?.variants?.length && `formats: ${d.variants.join(', ')}`,
      d?.availability && `availability: ${d.availability}`,
    ].filter(Boolean)
    return [
      `### ${p.name}`,
      '',
      p.description,
      '',
      parts.length ? `- ${parts.join('; ')}` : '',
      `- English page: ${siteUrl}${productPath(p.id, 'en')}`,
      `- Page en français (${frName}): ${siteUrl}${productPath(p.id, 'fr')}`,
      '',
    ]
      .filter((l) => l !== '')
      .join('\n')
  })

  const body = `# ${siteConfig.name}

> ${siteConfig.name} is a Malagasy company, founded in ${siteConfig.foundedYear} and based in Antananarivo, Madagascar, that grows, selects and exports agricultural products from Madagascar — Bourbon vanilla, cloves, cocoa, pepper, coffee, honey and spices — to importers and distributors worldwide (B2B, wholesale).

${dictionaries.en.about.p1}

The website is available in English and French.

## Key pages

- [Home (English)](${siteUrl}${homePath('en')})
- [Accueil (français)](${siteUrl}${homePath('fr')})
- [Product catalogue (English)](${siteUrl}${cataloguePath('en')})
- [Catalogue produits (français)](${siteUrl}${cataloguePath('fr')})

## Products

${productLines.join('\n\n')}

## Expert guides

${guides
  .map(
    (g) =>
      `- [${g.content.en.title}](${siteUrl}${guidePath(g.id, 'en')}): ${g.content.en.description} (French version: ${siteUrl}${guidePath(g.id, 'fr')})`,
  )
  .join('\n')}
- [All guides](${siteUrl}${guidesPath('en')})

## Frequently asked questions

${faq.map((f) => `- **${f.q}** ${f.a}`).join('\n')}

## Contact

- Email: ${siteConfig.email}
- Phone: ${siteConfig.phone}
- WhatsApp: ${siteConfig.whatsapp}
- Address: ${siteConfig.addressLine}
- LinkedIn: ${siteConfig.social.linkedin}
- Facebook: ${siteConfig.social.facebook}
- Quote requests: ${siteUrl}${homePath('en')}#contact
`

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
