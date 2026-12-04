import type { Metadata, Viewport } from 'next'
import { dictionaries } from '@/lib/dictionaries'
import { siteConfig, type Lang } from '@/lib/site-config'

export const siteUrl = 'https://agrofrancegasy.com'

const ogImage = {
  url: '/images/og-image.jpg',
  width: 1200,
  height: 630,
}

const text = {
  fr: {
    title: 'Produits locaux de Madagascar | Vanille, épices, cacao',
    description:
      'Agrofrancegasy exporte les meilleurs produits locaux de Madagascar : vanille Bourbon, girofle, cacao, poivre, café, miel et épices. Qualité premium et traçabilité.',
    ogTitle: 'Produits locaux de Madagascar | Agrofrancegasy',
    ogDescription:
      'Vanille Bourbon, girofle, cacao, poivre, café, miel et épices : les produits locaux de Madagascar, exportés avec qualité premium et traçabilité.',
    ogAlt: 'Produits locaux de Madagascar : vanille, épices et cacao - Agrofrancegasy',
    orgDescription:
      'Production, sélection et exportation de produits locaux de Madagascar : vanille Bourbon, épices, cacao, café et miel.',
    locale: 'fr_FR',
    altLocale: 'en_US',
  },
  en: {
    title: 'Madagascar Products Exporter | Bourbon Vanilla, Spices, Cocoa',
    description:
      'Agrofrancegasy exports premium products from Madagascar: Bourbon vanilla, cloves, cocoa, pepper, coffee, honey and spices. Wholesale for importers, full traceability.',
    ogTitle: 'Madagascar Products Exporter | Agrofrancegasy',
    ogDescription:
      'Bourbon vanilla, cloves, cocoa, pepper, coffee, honey and spices from Madagascar, exported with premium quality and full traceability.',
    ogAlt: 'Products from Madagascar: vanilla, spices and cocoa - Agrofrancegasy',
    orgDescription:
      'Production, selection and export of products from Madagascar: Bourbon vanilla, spices, cocoa, coffee and honey.',
    locale: 'en_US',
    altLocale: 'fr_FR',
  },
} as const

/** Métadonnées communes à toutes les pages d'une langue (layout racine). */
export function rootMetadata(lang: Lang): Metadata {
  const t = text[lang]
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.title, template: '%s | Agrofrancegasy' },
    description: t.description,
    applicationName: 'Agrofrancegasy',
    authors: [{ name: 'Agrofrancegasy', url: siteUrl }],
    creator: 'Agrofrancegasy',
    publisher: 'Agrofrancegasy',
    category: 'agriculture',
    openGraph: {
      type: 'website',
      locale: t.locale,
      alternateLocale: [t.altLocale],
      siteName: 'Agrofrancegasy',
      title: t.ogTitle,
      description: t.ogDescription,
      images: [{ ...ogImage, alt: t.ogAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.ogTitle,
      description: t.ogDescription,
      images: [ogImage.url],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: { google: 'k3jRqNOhA2I0y85ZSPOF1cO0w07r445cwl4UjFLk2zc' },
  }
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1f3d2f',
  width: 'device-width',
  initialScale: 1,
}

/** Balises canonical + hreflang (fr, en, x-default) pour une paire de pages. */
export function languageAlternates(lang: Lang, paths: Record<Lang, string>): Metadata['alternates'] {
  return {
    canonical: paths[lang],
    languages: { fr: paths.fr, en: paths.en, 'x-default': paths.fr },
  }
}

/** Données structurées de l'entreprise et du site, présentes sur toutes les pages. */
export function siteJsonLd(lang: Lang) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: siteConfig.name,
      url: siteUrl,
      logo: `${siteUrl}/images/logo.png`,
      image: `${siteUrl}${ogImage.url}`,
      description: text[lang].orgDescription,
      foundingDate: String(siteConfig.foundedYear),
      email: siteConfig.email,
      telephone: siteConfig.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Logt 52, Ampefiloha',
        addressLocality: 'Antananarivo',
        postalCode: '101',
        addressCountry: 'MG',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: siteConfig.email,
        telephone: siteConfig.phone,
        availableLanguage: ['French', 'English'],
      },
      areaServed: 'Worldwide',
      knowsAbout: [
        'Vanille Bourbon de Madagascar',
        'Madagascar Bourbon vanilla',
        'Épices de Madagascar',
        'Cacao de Madagascar',
        'Girofle',
        'Poivre',
        'Café',
        'Miel',
      ],
      sameAs: [siteConfig.social.linkedin, siteConfig.social.facebook],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: siteConfig.name,
      inLanguage: ['fr', 'en'],
      publisher: { '@id': `${siteUrl}/#organization` },
    },
  ]
}

/** Questions-réponses de la FAQ, au format lu par Google et les assistants IA. */
export function faqJsonLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: dictionaries[lang].faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

/** Sérialise des données JSON-LD pour une balise <script> sans risque d'injection. */
export function jsonLdHtml(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') }
}
