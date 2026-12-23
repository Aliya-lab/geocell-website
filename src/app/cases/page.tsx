import type { Metadata } from 'next'
import { CasesPageClient } from './CasesPageClient'

export const metadata: Metadata = {
  title: 'Geocell and Concrete Blanket Applications',
  description: 'Plan a PCA geocell inquiry for road subgrades and slopes, or a Concrete Blanket (GCCM) inquiry for channel lining and erosion control.',
  alternates: { canonical: 'https://www.sylvageo.com/cases' },
  openGraph: {
    title: 'Geocell and Concrete Blanket Applications | SylvaGeo',
    description: 'Plan a PCA geocell inquiry for road subgrades and slopes, or a Concrete Blanket (GCCM) inquiry for channel lining and erosion control.',
    url: 'https://www.sylvageo.com/cases',
  },
}

export default function CasesPage() {
  return <CasesPageClient />
}
