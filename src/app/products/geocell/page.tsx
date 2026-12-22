import type { Metadata } from 'next'
import { GeocellPageClient } from './GeocellPageClient'

export const metadata: Metadata = {
  title: 'PCA Geocell Specifications and Technical Data',
  description: 'Compare reference PCA geocell grades A–D, material yield and weld peel methods. Review panel geometry and request project-specific documents or a quotation.',
  alternates: { canonical: 'https://www.sylvageo.com/products/geocell' },
  openGraph: {
    title: 'PCA Geocell Specifications | SylvaGeo',
    description: 'Compare reference PCA geocell grades and request project-specific technical data.',
    url: 'https://www.sylvageo.com/products/geocell',
  },
}

export default function GeocellPage() {
  return (
    <>
      <GeocellPageClient />
      <section className="max-w-[1200px] mx-auto px-6 pb-16">
        <h2 className="text-2xl font-heading font-bold text-slate-rock-700">Request a geocell quote</h2>
        <p className="my-4 text-slate-rock-600">Include your application, project area, specified cell dimensions and delivery location if available.</p>
        <a className="text-eco-forest-800 font-medium underline" href="/contact?product=geocell">Send a PCA Geocell inquiry</a>
      </section>
    </>
  )
}
