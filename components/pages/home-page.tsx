import { I18nProvider } from '@/lib/i18n'
import type { Lang } from '@/lib/site-config'
import { faqJsonLd, jsonLdHtml } from '@/lib/seo'
import { Header } from '@/components/site/header'
import { Hero } from '@/components/site/hero'
import { About } from '@/components/site/about'
import { Commitments } from '@/components/site/commitments'
import { Products } from '@/components/site/products'
import { Madagascar } from '@/components/site/madagascar'
import { Process } from '@/components/site/process'
import { Certifications } from '@/components/site/certifications'
import { Gallery } from '@/components/site/gallery'
import { Faq } from '@/components/site/faq'
import { Contact } from '@/components/site/contact'
import { Footer } from '@/components/site/footer'
import { FloatingActions } from '@/components/site/floating-actions'
import { ProductMarquee } from '@/components/site/product-marquee'
import { MobileCtaBar } from '@/components/site/mobile-cta-bar'

export function HomePage({ lang }: { lang: Lang }) {
  return (
    <I18nProvider initialLang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(faqJsonLd(lang))} />
      <Header />
      <main>
        <Hero />
        <ProductMarquee />
        <About />
        <Commitments />
        <Products />
        <Madagascar />
        <Process />
        <Certifications />
        <Gallery />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
      <MobileCtaBar />
    </I18nProvider>
  )
}
