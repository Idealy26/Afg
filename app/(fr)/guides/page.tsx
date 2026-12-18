import { GuidesIndexPage, guidesIndexMetadata } from '@/components/pages/guide-page'

export const metadata = guidesIndexMetadata('fr')

export default function Page() {
  return <GuidesIndexPage lang="fr" />
}
