import '../globals.css'
import { RootDocument } from '@/components/pages/root-document'
import { rootMetadata } from '@/lib/seo'

export const metadata = rootMetadata('en')
export { viewport } from '@/lib/seo'

export default function EnglishRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="en">{children}</RootDocument>
}
