import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Lang } from '@/lib/site-config'
import {
  cataloguePath,
  findProduct,
  getProducts,
  homePath,
  productPath,
} from '@/lib/products-seo'
import { jsonLdHtml, languageAlternates, siteUrl } from '@/lib/seo'

const ui = {
  fr: {
    home: 'Accueil',
    catalogue: 'Catalogue',
    specs: 'Caractéristiques',
    quote: 'Demander un devis',
    others: 'Nos autres produits de Madagascar',
    switchLabel: 'English version',
    titleSuffix: 'Export',
  },
  en: {
    home: 'Home',
    catalogue: 'Catalogue',
    specs: 'Specifications',
    quote: 'Request a quote',
    others: 'Our other products from Madagascar',
    switchLabel: 'Version française',
    titleSuffix: 'Exporter',
  },
} as const

export function productStaticParams(lang: Lang) {
  return getProducts(lang).map((p) => ({ slug: p.slug }))
}

export function productMetadata(lang: Lang, slug: string): Metadata {
  const product = findProduct(lang, slug)
  if (!product) return {}
  const path = productPath(product.id, lang)
  return {
    title: `${product.name} | ${ui[lang].titleSuffix}`,
    description: product.short,
    alternates: languageAlternates(lang, {
      fr: productPath(product.id, 'fr'),
      en: productPath(product.id, 'en'),
    }),
    openGraph: {
      title: product.name,
      description: product.short,
      url: path,
      images: [{ url: product.image, alt: product.alt }],
    },
  }
}

export function ProductPage({ lang, slug }: { lang: Lang; slug: string }) {
  const product = findProduct(lang, slug)
  if (!product) notFound()

  const t = ui[lang]
  const other: Lang = lang === 'fr' ? 'en' : 'fr'
  const path = productPath(product.id, lang)

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: `${siteUrl}${product.image}`,
      url: `${siteUrl}${path}`,
      brand: { '@type': 'Brand', name: 'Agrofrancegasy' },
      manufacturer: { '@id': `${siteUrl}/#organization` },
      countryOfOrigin: 'MG',
      inLanguage: lang,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.home, item: `${siteUrl}${homePath(lang)}` },
        { '@type': 'ListItem', position: 2, name: t.catalogue, item: `${siteUrl}${cataloguePath(lang)}` },
        { '@type': 'ListItem', position: 3, name: product.name, item: `${siteUrl}${path}` },
      ],
    },
  ]

  const others = getProducts(lang).filter((p) => p.id !== product.id)

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-sm">
        <nav>
          <Link href={homePath(lang)}>{t.home}</Link> /{' '}
          <Link href={cataloguePath(lang)}>{t.catalogue}</Link> / {product.name}
        </nav>
        <Link href={productPath(product.id, other)} hrefLang={other} className="underline underline-offset-4">
          {t.switchLabel}
        </Link>
      </div>

      <h1 className="font-serif text-4xl">{product.name}</h1>

      <Image
        src={product.image}
        alt={product.alt}
        width={1200}
        height={800}
        className="my-8 rounded-lg"
        priority
      />

      <p className="text-lg leading-relaxed">{product.description}</p>

      <h2 className="mt-10 text-2xl">{t.specs}</h2>
      <ul className="mt-4 list-disc space-y-2 pl-6">
        {product.details.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>

      <Link
        href={`${homePath(lang)}#contact`}
        className="mt-10 inline-block rounded bg-[#1f3d2f] px-6 py-3 text-white"
      >
        {t.quote}
      </Link>

      <section className="mt-16 border-t pt-10">
        <h2 className="text-2xl">{t.others}</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {others.map((p) => (
            <li key={p.id}>
              <Link href={productPath(p.id, lang)} className="underline underline-offset-4 hover:text-[#1f3d2f]">
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
