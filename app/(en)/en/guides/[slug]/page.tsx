import type { Metadata } from 'next'
import { GuidePage, guideMetadata, guideStaticParams } from '@/components/pages/guide-page'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return guideStaticParams('en')
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return guideMetadata('en', (await params).slug)
}

export default async function Page({ params }: Props) {
  return <GuidePage lang="en" slug={(await params).slug} />
}
