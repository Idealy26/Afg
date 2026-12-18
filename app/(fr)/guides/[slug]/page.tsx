import type { Metadata } from 'next'
import { GuidePage, guideMetadata, guideStaticParams } from '@/components/pages/guide-page'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return guideStaticParams('fr')
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return guideMetadata('fr', (await params).slug)
}

export default async function Page({ params }: Props) {
  return <GuidePage lang="fr" slug={(await params).slug} />
}
