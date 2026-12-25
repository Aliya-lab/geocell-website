import type { Metadata } from 'next'
import { CasesPageClient } from './CasesPageClient'

export const metadata: Metadata = {
  title: 'Geocell and Concrete Blanket Applications',
  description: 'View anonymous geocell field photos and measurement notes. Use these examples to prepare a geocell or Concrete Blanket inquiry for your own site.',
  alternates: { canonical: 'https://www.sylvageo.com/cases' },
  openGraph: {
    title: 'Geocell and Concrete Blanket Applications | SylvaGeo',
    description: 'View anonymous geocell field photos and measurement notes. Use these examples to prepare a geocell or Concrete Blanket inquiry for your own site.',
    url: 'https://www.sylvageo.com/cases',
  },
}

export default function CasesPage() {
  return <CasesPageClient />
}
