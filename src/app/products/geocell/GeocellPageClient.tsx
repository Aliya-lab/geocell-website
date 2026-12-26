'use client'

import { SourceNote } from '@/components/sections/SourceNote'
import { trackGeocellQuote } from '@/lib/trackSubmission'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { FieldPhoto, ArchivePhoto } from '@/components/sections/GeocellField'
import { SpecTable } from '@/components/ui/SpecTable'
import { Button } from '@/components/ui/Button'
import { geocellProducts } from '@/data/geocell'

const subNavLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Specifications', href: '#specifications' },
  { label: 'Applications', href: '#applications' },
  { label: 'Documents', href: '#downloads' },
  { label: 'Pricing & RFQ', href: '#pricing' },
]
const applicationGuides = [
  {
    photo: 'aggregate' as const,
    heading: 'Road base and access roads',
    description: 'For civil roads, construction access and industrial vehicle routes. Share the subgrade assessment, traffic loads, aggregate and pavement section.',
    href: '/products/geocell/road-base',
    inquiryHref: '/contact?product=geocell&application=Road+Subgrade',
    inquiryLabel: 'Request a road geocell quote',
  },
  {
    photo: 'slope' as const,
    heading: 'Slope protection and erosion control',
    description: 'For engineered embankments and surface protection. Share the slope-face geometry, runoff, infill, anchorage and edge details.',
    href: '/products/geocell/slope-protection',
    inquiryHref: '/contact?product=geocell&application=Slope+Protection',
    inquiryLabel: 'Request a slope geocell quote',
  },
]

function SubNav({ activeSection }: { activeSection: string }) {
  return (
    <nav aria-label="Geocell product sections" className="sticky top-16 z-40 bg-white border-b border-slate-rock-100 shadow-sm">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex overflow-x-auto gap-5">
          {subNavLinks.map((link) => (
            <a key={link.href} href={link.href}
              aria-current={activeSection === link.href ? 'location' : undefined}
              className={`text-sm font-medium whitespace-nowrap min-h-[48px] inline-flex items-center border-b-2 transition-colors duration-150 ${
                activeSection === link.href
                  ? 'text-eco-forest-800 border-eco-forest-800'
                  : 'text-slate-rock-600 border-transparent hover:text-slate-rock-700'
              }`}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

const sectionClass = 'py-10 md:py-14 border-t border-slate-rock-100 scroll-mt-32'
const sectionTitle = 'text-2xl md:text-3xl font-heading font-bold text-slate-rock-700'
const textLink = 'inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4'

export function GeocellPageClient() {
  const [grade, setGrade] = useState('')
  const [activeSection, setActiveSection] = useState('#overview')

  useEffect(() => {
    const update = () => {
      const entered = subNavLinks.filter(({ href }) => {
        const el = document.getElementById(href.slice(1))
        return el && el.getBoundingClientRect().top <= 145
      })
      setActiveSection(entered.at(-1)?.href || '#overview')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <>
      <div className="bg-slate-rock-700 py-8 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <h1 className="text-[1.75rem] leading-tight sm:text-4xl font-heading font-bold text-white text-center">
            PCA Geocell for Ground Stabilization and Erosion Control
          </h1>
          <p className="text-slate-rock-200 text-center mt-3 max-w-xl mx-auto">
            Cellular confinement panels for road base stabilization, slope protection and channel lining. Grades A–D describe material and weld properties. Specify cell height and weld spacing separately.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-5 md:mt-7">
            <Button variant="primary" href="/contact?product=geocell" className="min-h-[48px]">
              Request a geocell quote
            </Button>
            <a href="#specifications" className="inline-flex min-h-[48px] items-center justify-center px-6 py-3 border-2 border-white rounded-btn text-white font-medium hover:bg-white hover:text-slate-rock-700">
              Compare grades and sizes
            </a>
          </div>
          <a href="#downloads" className="flex justify-center items-center min-h-[44px] mt-2 text-white text-sm font-medium underline underline-offset-4">Request technical documents</a>
        </div>
      </div>

      <SubNav activeSection={activeSection} />

      <div className="max-w-[1200px] mx-auto px-6 pb-10">
        <section id="overview" className="py-10 md:py-14 scroll-mt-32 grid lg:grid-cols-2 gap-6 lg:gap-10 items-center">
          <div>
            <h2 className={sectionTitle}>PCA geocell cellular confinement system</h2>
            <p className="mt-4 text-slate-rock-600 leading-relaxed">Geocell is an expandable three-dimensional cellular confinement system. Interconnected cells confine specified aggregate, soil or other designed infill. SylvaGeo supplies polymer nano-composite alloy (PCA) geocell through manufacturing partners for contractors, distributors and civil infrastructure buyers.</p>
            <dl className="mt-5 divide-y divide-slate-rock-100 border-y border-slate-rock-100 text-sm">
              <div className="grid grid-cols-[1fr_1.2fr] gap-2 py-3"><dt className="font-semibold">Reference material grades</dt><dd>A, B, C, D</dd></div>
              <div className="grid grid-cols-[1fr_1.2fr] gap-2 py-3"><dt className="font-semibold">Nominal cell heights</dt><dd>100, 120, 150, 200 mm</dd></div>
              <div className="grid grid-cols-[1fr_1.2fr] gap-2 py-3"><dt className="font-semibold">Nominal weld spacings</dt><dd>330, 356, 445, 600, 660, 712 mm</dd></div>
            </dl>
            <p className="mt-3 text-sm text-slate-rock-600">Which cell height goes with Type A? The grade alone does not determine height. Choose the required geometry from the project drawing and confirm availability for that grade.</p>
            <a className={textLink + ' mt-2'} href="/products/geocell/specifications">Technical specifications and tolerances →</a>
            <a className={textLink + ' sm:ml-5'} href="/products/geocell/calculator">Estimate from road or slope dimensions →</a>
          </div>
          <figure className="min-w-0">
            <Image src="/images/product-hero.webp" alt="Expanded geocell panels showing the cellular product form" width={1280} height={720} className="w-full h-auto rounded-card border border-slate-rock-100" />
            <figcaption className="mt-2 text-xs text-slate-rock-600">Product form illustration. The image does not identify a grade or a SylvaGeo project.</figcaption>
          </figure>
        </section>

        <section id="specifications" className={sectionClass}>
          <h2 className={sectionTitle}>Compare geocell material grades A–D</h2>
          <p className="mt-3 mb-5 max-w-3xl text-slate-rock-600">Compare tensile yield in MPa and weld junction values in kN/m. Check the test method for each column. Grades do not specify load capacity or panel size.</p>
          <SpecTable products={geocellProducts} showAll byGrade />

          <div className="mt-8 grid lg:grid-cols-[0.9fr_1.1fr] gap-6 lg:gap-10 items-start">
            <div>
              <h3 className="text-xl font-heading font-semibold text-slate-rock-700 mb-3">Reference cell heights</h3>
              <p className="text-sm text-slate-rock-600 mb-3">The original model reference lists these nominal heights. Inch values are approximate conversions, not separate imperial product sizes.</p>
              <dl className="grid grid-cols-2 gap-2 sm:gap-3">
                {[[100,'3.94'],[120,'4.72'],[150,'5.91'],[200,'7.87']].map(([mm,inch]) => (
                  <div key={mm} className="border border-slate-rock-100 bg-pearl-grey rounded-card p-3">
                    <dt className="font-heading text-lg font-semibold">{mm} mm</dt><dd className="text-sm text-slate-rock-600">≈ {inch} in</dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm text-slate-rock-600 mt-4">Not a grade-to-size mapping. Confirm order-specific drawings, tolerances, finish and perforation.</p>
            </div>
            <div>
              <h3 className="text-xl font-heading font-semibold text-slate-rock-700 mb-3">Nominal cell dimensions by weld spacing</h3>
              <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Reference panel geometry">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-rock-700 text-white"><tr><th scope="col" className="p-3">Weld spacing (mm)</th><th scope="col" className="p-3">Nominal cell dimensions (mm)</th></tr></thead>
                  <tbody>{[[330,'245 × 210'],[356,'260 × 224'],[445,'340 × 290'],[600,'430 × 385'],[660,'490 × 420'],[712,'520 × 448']].map(([spacing,cell])=><tr key={spacing} className="border-b border-slate-rock-100"><th scope="row" className="p-3 font-medium">{spacing}</th><td className="p-3 font-data">{cell}</td></tr>)}</tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 items-center mt-6">
            <label htmlFor="quote-grade" className="flex items-center flex-wrap gap-3 text-sm font-medium">
              Grade to quote
              <select id="quote-grade" value={grade} onChange={e => setGrade(e.target.value)} className="min-h-[48px] border border-slate-rock-300 rounded-btn bg-white px-3 text-base">
                <option value="">To be confirmed</option>
                {geocellProducts.map(p => <option key={p.id} value={p.type}>Type {p.type}</option>)}
              </select>
            </label>
            <Button href={'/contact?product=geocell' + (grade ? '&grade=' + grade : '')} className="min-h-[48px]">{grade ? 'Request a Type ' + grade + ' quote' : 'Request pricing'}</Button>
            <a href="/products/geocell/specifications" className={textLink}>Review tolerances and test methods →</a>
          </div>
          <SourceNote
            path="/products/geocell"
            title="PCA geocell grades and dimensions"
            summary="Grades A–D describe material and weld properties. Nominal heights of 100, 120, 150 and 200 mm are separate choices. The double-pull column is a reference only. Confirm the test configuration in the report."
            source="Geocell Specification, p. 1 (grade columns), Geocell Models, p. 1 (nominal geometry) and ISO 13426-1:2019, sections 4.3–4.4 (terminology)."
            href="/products/geocell/specifications#reference"
            label="Check methods and tolerances"
          />
        </section>

        <section id="applications" className={sectionClass}>
          <h2 className={sectionTitle}>Geocell for civil engineering applications</h2>
          <p className="mt-3 mb-5 text-slate-rock-600 max-w-3xl">Start with the application and project drawings rather than an assumed grade. The project designer must confirm the final specification, infill, connections and anchorage.</p>
          <div className="grid md:grid-cols-2 gap-4">
            {applicationGuides.map(item => (
              <article key={item.href} className="p-5 sm:p-6 border border-slate-rock-100 rounded-card bg-white shadow-card flex flex-col">
                <ArchivePhoto name={item.photo} />
                <h3 className="mt-4 font-heading text-xl font-semibold text-slate-rock-700">{item.heading}</h3>
                <p className="text-slate-rock-600 mt-3 flex-1 leading-relaxed">{item.description}</p>
                <a className={textLink + ' mt-3'} href={item.href}>{item.heading.startsWith('Road') ? 'Road procurement guide →' : 'Slope procurement guide →'}</a>
                <Button variant="secondary" href={item.inquiryHref} className="min-h-[48px] mt-2 self-start">{item.inquiryLabel}</Button>
              </article>
            ))}
          </div>
          <div className="grid md:grid-cols-[2fr_3fr] gap-5 md:gap-8 items-center mt-8" id="field-notes">
            <FieldPhoto example="face" />
            <div>
              <h3 className="text-xl font-heading font-semibold text-slate-rock-700">Which area should you measure for a geocell quote?</h3>
              <p className="mt-3 leading-relaxed text-slate-rock-600">For a single layer on a slope, measure along the ground from crest to toe. For a layered face like this one, include a cross section showing how far each layer extends into the fill. A front view leaves that depth hidden.</p>
              <a className={textLink + ' mt-2'} href="/cases#geocell-field">See field photos and measurement notes →</a>
            </div>
          </div>
          <p className="text-sm text-slate-rock-600 mt-5">For channels, mining routes, riverbanks and retaining structures, share the engineering requirements specific to the site.</p>
          <div className="flex flex-wrap gap-x-6">
            <a className={textLink} href="/cases#geocell-applications">Other geocell applications →</a>
            <a className={textLink} href="/products/geocell/installation">Installation checklist →</a>
            <a className={textLink} href="/products/geocell/geocell-vs-geogrid">Geocell vs geogrid →</a>
          </div>
        </section>

        <section id="downloads" className={sectionClass}>
          <h2 className={sectionTitle}>Technical documentation and supplier review</h2>
          <p className="mt-3 text-slate-rock-600 max-w-3xl">SylvaGeo is a China-based B2B supplier working with manufacturing partners. Before ordering, tell us which records your project requires so we can check applicability and availability against the specified grade and configuration.</p>
          <div className="mt-5 border border-slate-rock-100 rounded-card divide-y divide-slate-rock-100">
            {[
              ['Product data sheet and drawing', 'Material identification, grade, nominal and expanded dimensions, finish and perforation.'],
              ['Material and weld test documentation', 'Required methods, units, acceptance criteria and the applicable report scope.'],
              ['Order and receiving documentation', 'Requested packing dimensions, weight, identification, inspection and traceability records, where available.'],
            ].map(([name,detail])=>(
              <div key={name} className="p-4 sm:p-5 grid sm:grid-cols-[1fr_2fr] gap-1 sm:gap-4">
                <h3 className="font-semibold text-slate-rock-700">{name}</h3>
                <p className="text-sm text-slate-rock-600 leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>
          <h3 className="mt-6 text-xl font-semibold text-slate-rock-700">From the panel drawing to delivery</h3>
          <p className="mt-3 text-slate-rock-600">A cell opening is only one pocket in the expanded panel. Our dimensional schedule covers 24 reference configurations. For example, a 712 mm weld spacing and 100 mm height entry lists a 520 × 448 mm cell and a 5.20 × 11.20 m panel. Confirm the expansion dimensions on the current drawing before ordering.</p>
          <div id="packing" className="grid mt-6 md:grid-cols-[2fr_3fr] items-center gap-5 md:gap-8 scroll-mt-32">
            <ArchivePhoto name="packing" />
            <div className="space-y-3 text-slate-rock-600 leading-relaxed">
              <h3 className="text-xl font-semibold text-slate-rock-700">How are geocell panels packed for delivery?</h3>
              <p>Panels are bundled and strapped for transport. Expanded coverage tells you how much ground a panel covers. For a freight quote, ask for the packed dimensions, panels per bundle, bundle count and gross weight for your order.</p>
              <p>Send the destination ZIP code or port and any space available in an existing shipment. At receipt, compare the bundle count and labels with the packing list. Photograph damaged edges or broken straps before unpacking.</p>
              <a className={textLink} href="/contact?product=geocell&amp;field=packing">Request packing and freight details →</a>
            </div>
          </div>
          <p className="mt-3 text-sm text-slate-rock-600">Reference basis: SylvaGeo model schedule and packaging instructions reviewed December 25, 2026. Ask for the applicable drawing revision and test documentation for your specification.</p>
          <p className="mt-3 text-sm text-slate-rock-600">Online reference values do not constitute current batch results, certification or project approval. If an older sheet pairs each grade with one height, use the separate grade and geometry tables above and request a current drawing for your order.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-5">
            <Button href="/contact?product=geocell&amp;intent=documents" className="min-h-[48px]">Request geocell technical documents</Button>
            <a href="/products/geocell/specifications" className={textLink}>Technical submittal checklist →</a>
            <a href="/about" className={textLink}>About SylvaGeo →</a>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-32 bg-pearl-grey border border-slate-rock-100 rounded-card p-5 sm:p-8">
          <h2 className={sectionTitle}>Request a geocell price and delivery quote</h2>
          <p className="mt-3 text-slate-rock-600 max-w-3xl">Send the application, area, destination and required date for a first estimate. If your bid calls for 6 in (152.4 mm), confirm whether the reviewer accepts a nominal 150 mm panel before requesting that size.</p>
          <div id="bulk-orders" className="scroll-mt-36 mt-6 grid gap-4 md:grid-cols-2">
            <article className="bg-white rounded-card p-5 flex flex-col gap-3">
              <h3 className="text-xl font-heading font-bold text-slate-rock-700">Contractors · project bid</h3>
              <p>Start with the bid deadline, delivery ZIP code and quantity in ft², yd² or m². If the work is phased, show the area needed for each delivery.</p>
              <p>Flag origin restrictions, approved products and any substitution deadline before pricing. If HDPE is specified, confirm that the owner will consider PCA before including it in a bid.</p>
              <a className={textLink + ' mt-auto py-2'} href="/contact?product=geocell&amp;intent=project-bid" onClick={() => trackGeocellQuote('project-bid')}>Request a project bid quote →</a>
            </article>
            <article className="bg-white rounded-card p-5 flex flex-col gap-3">
              <h3 className="text-xl font-heading font-bold text-slate-rock-700">Distributors · bulk geocell orders</h3>
              <p>Separate the trial order from expected repeat volume for each size. Include your warehouse ZIP code or receiving port and the next shipment you could share.</p>
              <p>Ask for the minimum order by configuration, price breaks, packed dimensions, weight and lead time. Compare landed cost per usable ft² at each quantity, including local delivery and storage.</p>
              <a className={textLink + ' mt-auto py-2'} href="/contact?product=geocell&amp;intent=distributor" onClick={() => trackGeocellQuote('distributor')}>Check bulk pricing and minimums →</a>
            </article>
          </div>
          <p className="mt-4 text-sm text-slate-rock-600">SylvaGeo supplies from China. Confirm origin eligibility, freight terms and timing for each order. For 50–100 m², compare local stock first. A factory minimum and the quantity that makes freight economical can differ.</p>
          <div className="mt-6 border-t border-slate-rock-100 pt-5">
            <h3 className="text-xl font-heading font-semibold text-slate-rock-700">How do I compare delivered geocell prices per square yard?</h3>
            <p className="mt-3 max-w-3xl leading-relaxed">Divide the delivered material total by the net area on the drawing. For 400 SY, divide by 400 even if the order includes extra panels for cuts. Use the same delivery point, currency and included items for both offers.</p>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div><h4 className="font-semibold">Panels and accessories</h4><p className="mt-1 text-sm leading-relaxed">Check expanded coverage, panel count and cuts. Price connectors, anchors and tendons separately against the approved detail.</p></div>
              <div><h4 className="font-semibold">Packing and freight</h4><p className="mt-1 text-sm leading-relaxed">List bundles, gross weight, freight terms and named destination. Check who pays duties, local delivery and unloading.</p></div>
              <div><h4 className="font-semibold">Timing and exclusions</h4><p className="mt-1 text-sm leading-relaxed">Record lead time and quote expiry. Keep aggregate and installation separate when comparing material prices.</p></div>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-6">
              <a className={textLink} href="/downloads/geocell-bid-comparison.csv" download>Download the two-supplier quote worksheet (CSV)</a>
              <a className={textLink} href="/products/geocell/road-base#road-takeoff">Convert square yards for a road RFQ →</a>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-5 items-center">
            <Button href="/contact?product=geocell" className="min-h-[48px]">Send a PCA Geocell inquiry</Button>
            <a href="/products/geocell/cost" className={textLink}>Compare geocell costs →</a>
            <a href="/products/geocell/calculator" className={textLink}>Calculate panel quantities →</a>
            <a href="/support#project-brief" className={textLink}>Prepare a project brief →</a>
          </div>
        </section>
      </div>
    </>
  )
}
