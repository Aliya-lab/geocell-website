import type { Metadata } from 'next'
import { ContactPageClient } from './ContactPageClient'

export const metadata: Metadata = {
  title: 'Geocell & Concrete Blanket Quotes',
  description: 'Contact SylvaGeo for a PCA geocell or Concrete Blanket (GCCM) quote or technical inquiry. Share the application, estimated quantity and delivery destination if available.',
  alternates: { canonical: 'https://www.sylvageo.com/contact' },
  openGraph: {
    title: 'Geocell & Concrete Blanket Quotes | SylvaGeo',
    description: 'Contact SylvaGeo for a PCA geocell or Concrete Blanket (GCCM) quote or technical inquiry. Share the application, estimated quantity and delivery destination if available.',
    url: 'https://www.sylvageo.com/contact',
  },
}

export default function ContactPage() {
  return <ContactPageClient live={process.env.VERCEL_ENV === 'production'} />
}
