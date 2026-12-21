import type { Metadata } from 'next'
import { CasesPageClient } from './CasesPageClient'

export const metadata: Metadata = {
  title: 'Geocell Applications',
  description: 'Prepare a geocell inquiry for road subgrades, slopes, channels, haul roads, riverbanks and retaining walls.',
  alternates: { canonical: 'https://www.sylvageo.com/cases' },
  openGraph: {
    title: 'Geocell Applications | SylvaGeo',
    description: 'Prepare a geocell inquiry for road subgrades, slopes, channels, haul roads, riverbanks and retaining walls.',
    url: 'https://www.sylvageo.com/cases',
  },
}

export default function CasesPage() {
  return <CasesPageClient />
}
