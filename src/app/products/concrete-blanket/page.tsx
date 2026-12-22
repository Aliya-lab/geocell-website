import type { Metadata } from 'next'
import { ConcreteBlanketPageClient } from './ConcreteBlanketPageClient'
import { cbPage } from '@/data/concreteBlanket'

const description =
  'Explore 6, 10 and 15 mm uncoated Concrete Blanket (GCCM) for channel lining and erosion control. Review specifications and request installation documents.'

export const metadata: Metadata = {
  title: cbPage.title,
  description,
  alternates: { canonical: 'https://www.sylvageo.com/products/concrete-blanket' },
  openGraph: {
    title: `${cbPage.title} | SylvaGeo`,
    description,
    url: 'https://www.sylvageo.com/products/concrete-blanket',
  },
}

export default function ConcreteBlanketPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Concrete Blanket',
    alternateName: ['Cement Blanket', 'GCCM'],
    category: 'Geosynthetic cementitious composite mat',
    description: cbPage.productParagraphs[0],
    brand: { '@type': 'Brand', name: 'SylvaGeo' },
    url: 'https://www.sylvageo.com/products/concrete-blanket',
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ConcreteBlanketPageClient />
    </>
  )
}
