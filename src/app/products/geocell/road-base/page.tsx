import type { Metadata } from 'next'
import { ArchivePhoto } from '@/components/sections/GeocellField'
import { ApplicationGuide, type ApplicationGuideData } from '@/components/sections/ApplicationGuide'

const path = '/products/geocell/road-base'
const title = 'Geocell for Road Base and Access Roads'
const description = 'Prepare a commercial PCA geocell inquiry for road subgrades and access roads. Review specification, quantity, documentation and delivery inputs for US civil projects.'

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: 'https://www.sylvageo.com' + path },
  openGraph: { title: title + ' | SylvaGeo', description, url: 'https://www.sylvageo.com' + path },
}

const guide: ApplicationGuideData = {
  path,
  parent: { name: 'PCA Geocell', path: '/products/geocell' },
  heading: title,
  intro: 'For civil contractors, estimators and geosynthetic distributors sourcing cellular confinement panels for road base stabilization, road subgrades or access roads. Use these requirements to get a material quotation aligned with the project specification.',
  inquiryHref: '/contact?product=geocell&application=Road+Subgrade',
  inquiryLabel: 'Request a road geocell quote',
  sections: [
    {
      heading: 'Where PCA geocell fits a road project',
      paragraphs: [
        'Geocell is an expandable three-dimensional cellular confinement system that contains the specified infill within interconnected cells. In road works, it can be considered as part of a designed base or subgrade stabilization system. The project designer determines the pavement section, infill, layer thickness, connections and any separation or reinforcement layers.',
        'For permanent access roads, construction access or industrial vehicle routes, identify the intended use and expected loading before requesting a grade. SylvaGeo supplies PCA geocell through manufacturing partners; it is not a pavement design or installation service.',
      ],
    },
    {
      heading: 'Road geocell RFQ checklist',
      items: [
        { name: 'Application and loading', detail: 'Road type, design intent, vehicle or axle loads, frequency of traffic, site conditions and whether the route is temporary or permanent.' },
        { name: 'Subgrade and pavement section', detail: 'Provide available subgrade test results, drawings, proposed aggregate and the layer arrangement approved or being evaluated by the designer.' },
        { name: 'Material and panel specification', detail: 'Required polymer or grade, cell height, weld spacing, panel dimensions, texture and perforation where specified. PCA reference grades A–D represent material properties, not panel sizes or an automatic load class.' },
        { name: 'Quantity and units', detail: 'Estimated net installation area, quantities from the takeoff, specified allowances and required units (square feet or square metres; inches or millimetres). Identify panel configuration and any connection accessories to be priced separately.' },
        { name: 'Technical submittals and delivery', detail: 'List required specifications, tests, acceptance criteria, submittal date and destination ZIP code or port for US projects. Identify any domestic sourcing requirements and required arrival window.' },
      ],
    },
    {
      heading: 'Compare like-for-like before purchasing',
      paragraphs: [
        'Compare the offered polymer and measured properties against the same test methods and project criteria. A change in cell geometry, material grade or test basis should not be treated as equivalent without review. Confirm the scope of the quote: panels, accessories, documentation, packing, transport and commercial terms.',
        'If quantities or drawings are preliminary, label them as estimates. Ask for the applicable product specifications and technical documents before placing an order. Product applicability, price, lead time and shipment arrangements are confirmed for each inquiry rather than promised as local inventory.',
      ],
    },
  ],
  boundary: 'The final road section, load capacity, required geocell grade, cell geometry, infill and installation details must be determined or accepted by the qualified project designer. No project-specific design, agency approval, domestic-origin compliance or performance guarantee is established by this guide.',
  links: [
    { href: '/products/geocell/geocell-vs-geogrid', label: 'Geocell vs geogrid for road base' },
    { href: '/products/geocell/calculator', label: 'Geocell quantity and cost calculator' },
    { href: '/products/geocell/specifications', label: 'Review dimensional tolerances and technical submittal requirements' },
    { href: '/products/geocell#specifications', label: 'Compare PCA geocell reference grades and dimensions' },
    { href: '/products/geocell#downloads', label: 'Request applicable geocell technical documentation' },
    { href: '/support#project-brief', label: 'Prepare a geocell project brief' },
    { href: '/cases#geocell-applications', label: 'Review other geocell applications' },
  ],
}

export default function RoadBaseGuidePage() {
  return <ApplicationGuide guide={guide}>
    <section className="mb-8 grid sm:grid-cols-2 items-center gap-6">
      <ArchivePhoto name="aggregate" />
      <div>
        <h2 className="text-2xl font-heading font-bold text-slate-rock-700">Separate panel area from stone quantity</h2>
        <p className="mt-3 leading-relaxed text-slate-rock-600">The exposed edge shows where the cells end. Measure road length and width for panel coverage. Use the approved cross section to price the fill inside the cells and any cover above them separately.</p>
        <a href="/products/geocell/calculator#estimate" className="mt-3 inline-flex items-center min-h-[44px] underline underline-offset-4 text-eco-forest-800">Estimate coverage from road dimensions →</a>
      </div>
    </section>
  </ApplicationGuide>
}
