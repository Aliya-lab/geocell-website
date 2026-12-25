import type { Metadata } from 'next'
import { ArchivePhoto } from '@/components/sections/GeocellField'
import { ApplicationGuide, type ApplicationGuideData } from '@/components/sections/ApplicationGuide'

const path = '/products/geocell/road-base'
const title = 'Geocell for Road Base and Access Roads'
const description = 'Estimate geocell for gravel access roads and driveways in square feet or square yards. Compare panel coverage, aggregate and delivery for a contractor quote.'

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: 'https://www.sylvageo.com' + path },
  openGraph: { title: title + ' | SylvaGeo', description, url: 'https://www.sylvageo.com' + path },
}

const guide: ApplicationGuideData = {
  path,
  parent: { name: 'PCA Geocell', path: '/products/geocell' },
  heading: title,
  intro: 'Pricing a gravel access road? Start with the length and width of each lane and turnout, or the square yards on your bid sheet. You can estimate geocell coverage before you know the panel size.',
  inquiryHref: '/contact?product=geocell&application=Road+Subgrade',
  inquiryLabel: 'Request a road geocell quote',
  quickLink: { href: '/products/geocell/calculator#estimate', label: 'Calculate road coverage →' },
  sections: [
    {
      heading: 'How much geocell does a gravel access road need?',
      paragraphs: [
        'For a single layer, add the areas of all non-overlapping sections. In this hypothetical takeoff, a 500 ft by 12 ft lane covers 6,000 ft². Two rectangular turnouts, each extending 10 ft beyond the lane for 60 ft, add 1,200 ft². Total coverage is 7,200 ft², or 800 square yards (SY).',
        'If your bid already includes both turnouts in the 800 SY item, enter that quantity once. Ask whether the item covers panels only or also includes aggregate, connectors, site preparation and placement. Measure a tapered turnout from its outline instead of pricing the whole surrounding rectangle.',
      ],
    },
    {
      heading: 'Geocell ground grid for a gravel driveway or a work road?',
      paragraphs: [
        'A geocell ground grid opens into pockets that hold gravel. Check the drawing for a three-dimensional cell detail before comparing bids. A flat geogrid and a rigid gravel paver are different products.',
        'For a short residential driveway, compare local stock by delivered price for whole panels. For a work road, tell the supplier about loaded trucks, repeated turns and soft or wet sections. Have the project designer check the road section before selecting a cell height.',
      ],
    },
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
    { href: '/products/geocell#bulk-orders', label: 'Project bids and distributor bulk orders' },
    { href: '/products/geocell/cost', label: 'Compare local gravel and delivered geocell costs' },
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
