import type { Metadata } from 'next'
import { ProductPage, productMetadata, productStaticParams } from '@/components/pages/product-page'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return productStaticParams('fr')
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return productMetadata('fr', (await params).slug)
}

export default async function Page({ params }: Props) {
  return <ProductPage lang="fr" slug={(await params).slug} />
}
