import type { Metadata } from 'next'
import { ProductPage, productMetadata, productStaticParams } from '@/components/pages/product-page'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return productStaticParams('en')
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return productMetadata('en', (await params).slug)
}

export default async function Page({ params }: Props) {
  return <ProductPage lang="en" slug={(await params).slug} />
}
