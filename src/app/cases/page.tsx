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
  return (
    <>
      <CasesPageClient />
      <nav aria-label="Product specifications" className="max-w-[1200px] mx-auto px-6 pb-16 flex flex-wrap gap-x-8 gap-y-4 text-eco-forest-800 font-medium underline">
        <a href="/products/geocell">PCA Geocell specifications</a>
        <a href="/products/concrete-blanket">Concrete Blanket (GCCM) specifications</a>
      </nav>
    </>
  )
}
