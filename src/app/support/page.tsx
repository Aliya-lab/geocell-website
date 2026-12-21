import type { Metadata } from 'next'
import { SupportPageClient } from './SupportPageClient'

export const metadata: Metadata = {
  title: 'Technical Support & FAQ',
  description: 'PCA geocell FAQs, installation overview and project inquiry form.',
  alternates: { canonical: 'https://www.sylvageo.com/support' },
  openGraph: {
    title: 'Technical Support and FAQ',
    description: 'PCA geocell FAQs, installation overview and project inquiry form.',
    url: 'https://www.sylvageo.com/support',
  },
}

export default function SupportPage() {
  return <SupportPageClient />
}
