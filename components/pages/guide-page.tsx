import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ArrowUpRight, Clock, Lightbulb, MessageCircle } from 'lucide-react'
import { Logo } from '@/components/site/logo'
import { findGuide, guidePath, guides, guidesPath, type Guide, type GuideBlock } from '@/lib/guides'
import { getProducts, homePath, productPath } from '@/lib/products-seo'
import { jsonLdHtml, languageAlternates, siteUrl } from '@/lib/seo'
import { siteConfig, type Lang } from '@/lib/site-config'

const ui = {
  fr: {
    home: 'Accueil',
    guides: 'Guides',
    quote: 'Demander un devis',
    quoteShort: 'Devis',
    switchLabel: 'English',
    readTime: (n: number) => `${n} min de lecture`,
    updated: 'Mis à jour le',
    toc: 'Sommaire',
    faq: 'Questions fréquentes',
    products: 'Produits liés',
    otherGuides: 'Autres guides',
    read: 'Lire le guide',
    ctaTitle: 'Un projet d’approvisionnement\u00a0?',
    ctaText:
      'Échantillons qualifiés sur demande, documentation export complète et réponse sous 48 h ouvrées.',
    whatsapp: 'WhatsApp',
    indexTitle: 'Guides d’expert\u00a0: produits de Madagascar',
    indexMetaTitle: 'Guides d’expert sur la vanille, les épices et le cacao de Madagascar',
    indexDescription:
      'Guides pratiques pour importateurs et professionnels : grades de vanille, import d’épices de Madagascar, cacao fin du Sambirano, qualité et documents d’export.',
    indexIntro:
      'Tout ce qu’un importateur doit savoir pour acheter les produits de Madagascar en confiance : qualité, grades, réglementation et logistique, expliqués par un exportateur basé à Antananarivo.',
    dateLocale: 'fr-FR',
  },
  en: {
    home: 'Home',
    guides: 'Guides',
    quote: 'Request a quote',
    quoteShort: 'Quote',
    switchLabel: 'Français',
    readTime: (n: number) => `${n} min read`,
    updated: 'Updated',
    toc: 'Contents',
    faq: 'Frequently asked questions',
    products: 'Related products',
    otherGuides: 'More guides',
    read: 'Read the guide',
    ctaTitle: 'Planning your sourcing?',
    ctaText: 'Qualified samples on request, full export documentation and a reply within 48 business hours.',
    whatsapp: 'WhatsApp',
    indexTitle: 'Expert guides: products from Madagascar',
    indexMetaTitle: 'Expert Guides on Madagascar Vanilla, Spices and Cocoa',
    indexDescription:
      'Practical guides for importers and professionals: vanilla grades, importing spices from Madagascar, Sambirano fine cocoa, quality and export documents.',
    indexIntro:
      'Everything an importer needs to know to buy products from Madagascar with confidence: quality, grades, regulations and logistics, explained by an exporter based in Antananarivo.',
    dateLocale: 'en-GB',
  },
} as const

const whatsappHref = `https://wa.me/${siteConfig.whatsapp.replace(/[^\d]/g, '')}`

function formatDate(iso: string, lang: Lang) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(ui[lang].dateLocale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// ---------------------------------------------------------------- Métadonnées

export function guideStaticParams(lang: Lang) {
  return guides.map((g) => ({ slug: g.content[lang].slug }))
}

export function guideMetadata(lang: Lang, slug: string): Metadata {
  const guide = findGuide(lang, slug)
  if (!guide) return {}
  const c = guide.content[lang]
  return {
    title: { absolute: `${c.metaTitle} | Agrofrancegasy` },
    description: c.description,
    alternates: languageAlternates(lang, {
      fr: guidePath(guide.id, 'fr'),
      en: guidePath(guide.id, 'en'),
    }),
    openGraph: {
      type: 'article',
      title: c.title,
      description: c.description,
      url: guidePath(guide.id, lang),
      publishedTime: guide.published,
      modifiedTime: guide.updated,
      images: [{ url: guide.image, alt: c.title }],
    },
  }
}

export function guidesIndexMetadata(lang: Lang): Metadata {
  const t = ui[lang]
  return {
    title: { absolute: `${t.indexMetaTitle} | Agrofrancegasy` },
    description: t.indexDescription,
    alternates: languageAlternates(lang, { fr: guidesPath('fr'), en: guidesPath('en') }),
    openGraph: { title: t.indexMetaTitle, description: t.indexDescription, url: guidesPath(lang) },
  }
}

// ---------------------------------------------------------------- Mise en page

function TopBar({ lang, switchHref }: { lang: Lang; switchHref: string }) {
  const t = ui[lang]
  const other: Lang = lang === 'fr' ? 'en' : 'fr'
  return (
    <header className="border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link href={homePath(lang)} aria-label="Agrofrancegasy" className="min-w-0 text-foreground">
          <Logo />
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium sm:gap-6">
          <Link href={guidesPath(lang)} className="hidden text-muted-foreground hover:text-primary sm:inline">
            {t.guides}
          </Link>
          <Link href={switchHref} hrefLang={other} className="text-muted-foreground hover:text-primary">
            {t.switchLabel}
          </Link>
          <Link
            href={`${homePath(lang)}#contact`}
            className="shrink-0 rounded-full bg-primary px-4 py-2 text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <span className="sm:hidden">{t.quoteShort}</span>
            <span className="hidden sm:inline">{t.quote}</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}

function CtaBox({ lang }: { lang: Lang }) {
  const t = ui[lang]
  return (
    <aside className="rounded-2xl bg-cocoa p-7 text-cocoa-foreground sm:p-9">
      <p className="font-serif text-2xl text-cream">{t.ctaTitle}</p>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-cream/75">{t.ctaText}</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          href={`${homePath(lang)}#contact`}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--gold)] px-6 py-3 text-sm font-semibold text-cocoa transition-colors hover:bg-[color:var(--gold)]/90"
        >
          {t.quote}
          <ArrowUpRight className="size-4" />
        </Link>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-cream/10"
        >
          <MessageCircle className="size-4" />
          {t.whatsapp}
        </a>
      </div>
    </aside>
  )
}

function Block({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case 'p':
      return <p className="leading-relaxed text-foreground/85">{block.text}</p>
    case 'ul':
      return (
        <ul className="space-y-2.5 pl-5 text-foreground/85 marker:text-[color:var(--gold)] [list-style:disc]">
          {block.items.map((item) => (
            <li key={item} className="pl-1 leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      )
    case 'ol':
      return (
        <ol className="space-y-3 pl-5 text-foreground/85 marker:font-semibold marker:text-primary [list-style:decimal]">
          {block.items.map((item) => (
            <li key={item} className="pl-1 leading-relaxed">
              {item}
            </li>
          ))}
        </ol>
      )
    case 'table':
      return (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[520px] border-collapse text-sm">
            <thead className="bg-secondary/60">
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 text-left font-semibold text-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join('|')} className="border-t border-border align-top">
                  {row.map((cell, i) => (
                    <td key={i} className={i === 0 ? 'px-4 py-3 font-medium text-foreground' : 'px-4 py-3 text-foreground/80'}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'tip':
      return (
        <div className="flex gap-4 rounded-xl border border-[color:var(--gold)]/40 bg-[color:var(--gold)]/10 p-5">
          <Lightbulb className="mt-0.5 size-5 shrink-0 text-[color:var(--gold)]" />
          <div>
            <p className="font-semibold text-foreground">{block.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-foreground/80">{block.text}</p>
          </div>
        </div>
      )
  }
}

function GuideCard({ guide, lang }: { guide: Guide; lang: Lang }) {
  const c = guide.content[lang]
  return (
    <Link
      href={guidePath(guide.id, lang)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={guide.image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[color:var(--gold)]">{c.kicker}</p>
        <h2 className="mt-2 font-serif text-xl font-medium leading-snug text-foreground">{c.title}</h2>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-primary">
          {ui[lang].read}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  )
}

// ---------------------------------------------------------------- Page d'un guide

export function GuidePage({ lang, slug }: { lang: Lang; slug: string }) {
  const guide = findGuide(lang, slug)
  if (!guide) notFound()

  const t = ui[lang]
  const c = guide.content[lang]
  const other: Lang = lang === 'fr' ? 'en' : 'fr'
  const url = `${siteUrl}${guidePath(guide.id, lang)}`
  const related = getProducts(lang).filter((p) => guide.productIds.includes(p.id))
  const otherGuides = guides.filter((g) => g.id !== guide.id)

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: c.title,
      description: c.description,
      image: `${siteUrl}${guide.image}`,
      inLanguage: lang,
      datePublished: guide.published,
      dateModified: guide.updated,
      mainEntityOfPage: url,
      author: { '@id': `${siteUrl}/#organization` },
      publisher: { '@id': `${siteUrl}/#organization` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.home, item: `${siteUrl}${homePath(lang)}` },
        { '@type': 'ListItem', position: 2, name: t.guides, item: `${siteUrl}${guidesPath(lang)}` },
        { '@type': 'ListItem', position: 3, name: c.title, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: lang,
      mainEntity: c.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <TopBar lang={lang} switchHref={guidePath(guide.id, other)} />

      <main className="overflow-x-clip">
        <section className="bg-secondary/40">
          <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 sm:px-8 sm:pt-14">
            <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
              <Link href={homePath(lang)} className="hover:text-primary">
                {t.home}
              </Link>
              <span className="mx-2">/</span>
              <Link href={guidesPath(lang)} className="hover:text-primary">
                {t.guides}
              </Link>
            </nav>
            <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--gold)]">{c.kicker}</p>
                <h1 className="mt-4 font-serif text-3xl font-medium leading-[1.1] text-balance text-foreground sm:text-5xl">
                  {c.title}
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{c.intro}</p>
                <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-4" />
                    {t.readTime(guide.readingMinutes)}
                  </span>
                  <span>
                    {t.updated} <time dateTime={guide.updated}>{formatDate(guide.updated, lang)}</time>
                  </span>
                </p>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={guide.image} alt={c.title} fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[240px_1fr]">
          <aside className="lg:sticky lg:top-8 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t.toc}</p>
            <ol className="mt-4 space-y-2.5 border-l border-border text-sm">
              {c.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="-ml-px block border-l border-transparent pl-4 text-muted-foreground hover:border-primary hover:text-primary">
                    {s.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className="-ml-px block border-l border-transparent pl-4 text-muted-foreground hover:border-primary hover:text-primary">
                  {t.faq}
                </a>
              </li>
            </ol>
          </aside>

          <article className="min-w-0 max-w-3xl">
            {c.sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-8 pb-10">
                <h2 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">{s.title}</h2>
                <div className="mt-5 space-y-5">
                  {s.blocks.map((b, i) => (
                    <Block key={i} block={b} />
                  ))}
                </div>
              </section>
            ))}

            <CtaBox lang={lang} />

            <section id="faq" className="scroll-mt-8 pt-14">
              <h2 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">{t.faq}</h2>
              <div className="mt-6 divide-y divide-border rounded-2xl border border-border bg-card">
                {c.faq.map((f) => (
                  <details key={f.q} className="group p-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-foreground">
                      {f.q}
                      <span className="text-xl text-[color:var(--gold)] transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            {related.length > 0 ? (
              <section className="pt-14">
                <h2 className="font-serif text-2xl font-medium text-foreground">{t.products}</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {related.map((p) => (
                    <li key={p.id}>
                      <Link
                        href={productPath(p.id, lang)}
                        className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 transition-colors hover:border-primary/40"
                      >
                        <span className="relative size-12 shrink-0 overflow-hidden rounded-lg">
                          <Image src={p.image} alt="" fill sizes="48px" className="object-cover" />
                        </span>
                        <span className="font-medium text-foreground">{p.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </article>
        </div>

        <section className="border-t border-border bg-secondary/40">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <h2 className="font-serif text-2xl font-medium text-foreground">{t.otherGuides}</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {otherGuides.map((g) => (
                <GuideCard key={g.id} guide={g} lang={lang} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

// ---------------------------------------------------------------- Liste des guides

export function GuidesIndexPage({ lang }: { lang: Lang }) {
  const t = ui[lang]
  const other: Lang = lang === 'fr' ? 'en' : 'fr'

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t.indexTitle,
    description: t.indexDescription,
    url: `${siteUrl}${guidesPath(lang)}`,
    inLanguage: lang,
    publisher: { '@id': `${siteUrl}/#organization` },
    hasPart: guides.map((g) => ({
      '@type': 'Article',
      headline: g.content[lang].title,
      url: `${siteUrl}${guidePath(g.id, lang)}`,
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <TopBar lang={lang} switchHref={guidesPath(other)} />
      <main className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--gold)]">{t.guides}</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl font-medium leading-[1.1] text-balance text-foreground sm:text-5xl">
          {t.indexTitle}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{t.indexIntro}</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => (
            <GuideCard key={g.id} guide={g} lang={lang} />
          ))}
        </div>
        <div className="mt-16">
          <CtaBox lang={lang} />
        </div>
      </main>
    </>
  )
}
