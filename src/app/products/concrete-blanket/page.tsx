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
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Concrete Blanket', path: '/products/concrete-blanket' },
  ]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(({ name, path }, index) => ({
      '@type': 'ListItem', position: index + 1, name, item: 'https://www.sylvageo.com' + path,
    })),
  }

  return (
    <>
      <nav aria-label="Breadcrumb" className="bg-slate-rock-700 text-white">
        <ol className="max-w-[1200px] mx-auto px-6 pt-3 flex flex-wrap items-center gap-x-2 text-sm">
          {trail.map(({ name, path }, index) => (
            <li key={path} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">/</span>}
              {index === trail.length - 1 ? <span aria-current="page">{name}</span> :
                <a href={path} className="inline-flex items-center min-h-[44px] underline underline-offset-4">{name}</a>}
            </li>
          ))}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ConcreteBlanketPageClient />
    </>
  )
}
