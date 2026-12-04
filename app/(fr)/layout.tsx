import '../globals.css'
import { RootDocument } from '@/components/pages/root-document'
import { rootMetadata } from '@/lib/seo'

export const metadata = rootMetadata('fr')
export { viewport } from '@/lib/seo'

export default function FrenchRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="fr">{children}</RootDocument>
}
