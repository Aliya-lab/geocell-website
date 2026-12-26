import { webRevisionFor } from '@/data/webRevision'
import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.sylvageo.com'
  return [
    { url: base },
    { url: `${base}/products` },
    { url: `${base}/products/geocell`, lastModified: webRevisionFor('/products/geocell') },
    { url: `${base}/products/geocell/road-base`, lastModified: webRevisionFor('/products/geocell/road-base') },
    { url: `${base}/products/geocell/slope-protection` },
    { url: `${base}/products/geocell/specifications`, lastModified: webRevisionFor('/products/geocell/specifications') },
    { url: `${base}/products/geocell/cost` },
    { url: `${base}/products/geocell/calculator`, lastModified: webRevisionFor('/products/geocell/calculator') },
    { url: `${base}/products/geocell/installation` },
    { url: `${base}/products/geocell/geocell-vs-geogrid` },
    { url: `${base}/products/concrete-blanket`, lastModified: webRevisionFor('/products/concrete-blanket') },
    { url: `${base}/products/concrete-blanket/channel-lining` },
    { url: `${base}/cases`, lastModified: webRevisionFor('/cases') },
    { url: `${base}/support` },
    { url: `${base}/about` },
    { url: `${base}/contact` },
    { url: `${base}/privacy` },
  ]
}
