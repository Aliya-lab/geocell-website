import Link from 'next/link'

export type ApplicationGuideData = {
  path: string
  parent: { name: string; path: string }
  heading: string
  intro: string
  inquiryHref: string
  inquiryLabel: string
  quickLink?: { href: string; label: string }
  sections: { heading: string; paragraphs?: string[]; items?: { name: string; detail: string }[] }[]
  boundary: string
  links: { href: string; label: string }[]
}

export function ApplicationGuide({ guide, children }: { guide: ApplicationGuideData; children?: React.ReactNode }) {
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    guide.parent,
    { name: guide.heading, path: guide.path },
  ]
  const breadcrumbs = {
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
            <li key={path} className="flex flex-wrap items-center gap-2">
              {index > 0 && <span aria-hidden="true">/</span>}
              {index === trail.length - 1 ? <span aria-current="page">{name}</span> :
                <Link href={path} className="inline-flex min-h-[44px] items-center underline underline-offset-4">{name}</Link>}
            </li>
          ))}
        </ol>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(breadcrumbs)}} />
      <div className="bg-slate-rock-700 text-white">
        <div className="max-w-[1200px] mx-auto px-6 pt-10 pb-14 md:pt-14 md:pb-20">
          <h1 className="text-3xl md:text-4xl font-heading font-bold max-w-4xl">{guide.heading}</h1>
          <p className="mt-4 text-slate-rock-200 max-w-3xl leading-relaxed">{guide.intro}</p>
          <a href={guide.inquiryHref} className="mt-6 inline-flex min-h-[48px] items-center justify-center bg-eco-forest-800 text-white rounded-btn px-5 py-3 font-medium hover:bg-eco-forest-900">{guide.inquiryLabel}</a>
          {guide.quickLink && <a className="inline-flex items-center min-h-[48px] px-4 mt-2 font-medium underline underline-offset-4" href={guide.quickLink.href}>{guide.quickLink.label}</a>}
        </div>
      </div>
      <div className="max-w-[1200px] mx-auto px-6 py-10 md:py-16">
        <article className="max-w-4xl">
          {children}
          {guide.sections.map(section => (
            <section key={section.heading} className="pb-8 mb-8 border-b border-slate-rock-100">
              <h2 className="text-2xl font-heading font-bold text-slate-rock-700">{section.heading}</h2>
              {section.paragraphs?.map(paragraph => <p key={paragraph} className="mt-4 text-slate-rock-600 leading-relaxed">{paragraph}</p>)}
              {section.items && (
                <dl className="mt-5 grid gap-3">
                  {section.items.map(item => (
                    <div key={item.name} className="border border-slate-rock-100 bg-white rounded-card px-4 py-3">
                      <dt className="font-heading font-semibold text-slate-rock-700">{item.name}</dt>
                      <dd className="mt-1 text-slate-rock-600 leading-relaxed">{item.detail}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </section>
          ))}
          <aside className="bg-white border border-slate-rock-100 rounded-card p-5 mb-8">
            <h2 className="text-xl font-heading font-bold text-slate-rock-700">Project design and approval</h2>
            <p className="mt-3 leading-relaxed text-slate-rock-600">{guide.boundary}</p>
          </aside>
          <section>
            <h2 className="text-2xl font-heading font-bold text-slate-rock-700">Specifications and project inquiry</h2>
            <div className="flex flex-col items-start gap-1 mt-3">
              {guide.links.map(link => <Link key={link.href} href={link.href} className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">{link.label}</Link>)}
              <a href={guide.inquiryHref} className="inline-flex min-h-[48px] items-center justify-center mt-3 bg-eco-forest-800 text-white rounded-btn px-5 py-3 font-medium hover:bg-eco-forest-900">{guide.inquiryLabel}</a>
            </div>
          </section>
        </article>
      </div>
    </>
  )
}
