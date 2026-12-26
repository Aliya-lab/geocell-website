// Keep the web revision separate from the dates of the underlying documents.
import { webRevisionFor } from '@/data/webRevision'

type SourceNoteProps = {
  path: string
  title: string
  summary: string
  source: string
  href: string
  label: string
}

export function SourceNote({ path, title, summary, source, href, label }: SourceNoteProps) {
  const webRevision = webRevisionFor(path)
  const page = 'https://www.sylvageo.com' + path
  const url = page + '#reference'
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebPageElement',
    '@id': url,
    url,
    isPartOf: { '@type': 'WebPage', '@id': page, url: page },
    publisher: { '@type': 'Organization', name: 'SylvaGeo', url: 'https://www.sylvageo.com' },
    name: title,
    description: summary,
    dateModified: webRevision,
  }

  return (
    <section id="reference" aria-labelledby="reference-heading"
      className="my-6 scroll-mt-36 max-w-3xl border-l-4 border-eco-forest-800 bg-white px-4 py-4 sm:px-6">
      <p className="text-sm text-slate-rock-600">SylvaGeo · Web revision <time dateTime={webRevision}>{webRevision}</time></p>
      <h3 id="reference-heading" className="mt-2 text-lg font-heading font-bold text-slate-rock-700">{title}</h3>
      <p className="mt-2 leading-relaxed">{summary}</p>
      <p className="mt-2 text-sm leading-relaxed text-slate-rock-600"><strong>Source</strong> · {source}</p>
      <div className="mt-2 flex flex-wrap gap-x-6 text-sm font-medium text-eco-forest-800 underline underline-offset-4">
        <a href={url} className="inline-flex min-h-[44px] items-center">Link to this reference</a>
        <a href={href} className="inline-flex min-h-[44px] items-center">{label}</a>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
    </section>
  )
}
