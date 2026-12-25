import type { Metadata } from 'next'
import { CasesPageClient } from './CasesPageClient'

export const metadata: Metadata = {
  title: 'Geocell and Concrete Blanket Applications',
  description: 'View geocell field photos of layered faces and channel banks. Compare measurement needs and prepare a geocell or Concrete Blanket inquiry.',
  alternates: { canonical: 'https://www.sylvageo.com/cases' },
  openGraph: {
    title: 'Geocell and Concrete Blanket Applications | SylvaGeo',
    description: 'View geocell field photos of layered faces and channel banks. Compare measurement needs and prepare a geocell or Concrete Blanket inquiry.',
    url: 'https://www.sylvageo.com/cases',
  },
}

export default function CasesPage() {
  return <CasesPageClient />
}
