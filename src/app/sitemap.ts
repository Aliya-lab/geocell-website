import { webRevision } from '@/data/webRevision'
import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.sylvageo.com'
  return [
    { url: base },
    { url: `${base}/products` },
    { url: `${base}/products/geocell`, lastModified: webRevision },
    { url: `${base}/products/geocell/road-base` },
    { url: `${base}/products/geocell/slope-protection` },
    { url: `${base}/products/geocell/specifications`, lastModified: webRevision },
    { url: `${base}/products/geocell/cost` },
    { url: `${base}/products/geocell/calculator`, lastModified: webRevision },
    { url: `${base}/products/geocell/installation` },
    { url: `${base}/products/geocell/geocell-vs-geogrid` },
    { url: `${base}/products/concrete-blanket`, lastModified: webRevision },
    { url: `${base}/products/concrete-blanket/channel-lining` },
    { url: `${base}/cases`, lastModified: webRevision },
    { url: `${base}/support` },
    { url: `${base}/about` },
    { url: `${base}/contact` },
    { url: `${base}/privacy` },
  ]
}
