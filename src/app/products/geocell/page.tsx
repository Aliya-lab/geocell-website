import type { Metadata } from 'next'
import { GeocellPageClient } from './GeocellPageClient'

const title = 'Geocell Supplier – PCA Cellular Confinement'
const description = 'Source PCA geocell cellular confinement panels for road base stabilization, slope protection and erosion control. Review reference specifications and request a commercial quote.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://www.sylvageo.com/products/geocell' },
  openGraph: {
    title: `${title} | SylvaGeo`,
    description,
    url: 'https://www.sylvageo.com/products/geocell',
  },
}

export default function GeocellPage() {
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'PCA Geocell', path: '/products/geocell' },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GeocellPageClient />
    </>
  )
}
