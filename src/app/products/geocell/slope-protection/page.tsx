import type { Metadata } from 'next'
import { ArchivePhoto } from '@/components/sections/GeocellField'
import { ApplicationGuide, type ApplicationGuideData } from '@/components/sections/ApplicationGuide'

const path = '/products/geocell/slope-protection'
const title = 'Geocell Erosion Control and Slope Protection'
const description = 'Price geocell slope protection for embankment repairs. Check the measured face area, infill, anchors and installation scope against a public bid example.'

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: 'https://www.sylvageo.com' + path },
  openGraph: { title: title + ' | SylvaGeo', description, url: 'https://www.sylvageo.com' + path },
}

// Application Engineering, Installation & Construction Manual and Accessory System
// Extraction (source reference materials). No project performance or fixed design values.
const guide: ApplicationGuideData = {
  path,
  parent: { name: 'PCA Geocell', path: '/products/geocell' },
  heading: title,
  intro: 'For civil contractors, erosion-control specialists and distributors sourcing cellular confinement panels for embankments, cut and fill slopes, and surface protection. Review the proposed surface treatment and fastening system before requesting a material quote.',
  inquiryHref: '/contact?product=geocell&application=Slope+Protection',
  inquiryLabel: 'Request a slope protection geocell quote',
  sections: [
    {
      heading: 'How a geocell erosion-control system works',
      paragraphs: [
        'Expanded geocell panels contain infill in interconnected three-dimensional cells. On a prepared, stable slope, this confinement can help limit displacement of the surface infill. The selected infill, drainage, panel geometry, connections and anchorage work together as part of the project design.',
        'Surface erosion control is distinct from stabilizing an unstable soil mass. A geocell facing is not a substitute for a geotechnical stability assessment or a designed retaining structure. Concentrated runoff, toe scour, saturation and water-level changes require specific engineering review.',
      ],
      items: [
        { name: 'Vegetated surface', detail: 'Where specified, cells may contain suitable soil for vegetation. Review runoff, establishment conditions and maintenance with the designer.' },
        { name: 'Aggregate-filled surface', detail: 'Where the drawings call for aggregate, confirm the specified infill, cell geometry and edge treatment.' },
        { name: 'Concrete-filled cells', detail: 'Where specified, review the concrete infill, drainage, joints and connections as part of the designed surface protection system.' },
      ],
    },
    {
      heading: 'What to include in a slope geocell RFQ',
      items: [
        { name: 'Site and erosion conditions', detail: 'Slope face length, width and gradient; crest, toe and transitions; substrate, runoff paths, existing drainage and erosion history. Share drawings or site photographs if available.' },
        { name: 'Infill and panel geometry', detail: 'Identify the specified soil, aggregate or concrete infill; required material grade, cell height, weld spacing and perforation or texture. Provide net slope-face coverage, not only its plan area.' },
        { name: 'Anchorage and connections', detail: 'List the anchors, tendons or reinforcement straps, connectors and edge details required by the design. Request compatible component information and quote quantities separately; do not assume accessories are included with panels.' },
        { name: 'Documentation and delivery', detail: 'Identify specified test methods, acceptance criteria, units, required date and delivery destination. For US projects, include the destination ZIP code and any domestic sourcing or project-specific submittal requirements.' },
      ],
    },
    {
      heading: 'Procurement and installation coordination',
      paragraphs: [
        'Before ordering, confirm the expanded panel configuration, connection details, material tolerances and the matching accessory documentation against the drawings. A nominal cell height alone does not determine the correct grade or anchorage.',
        'Coordinate substrate preparation, panel placement, connections, anchorage, infill and final inspection with the approved design and current installation instructions. Confirm access, handling and the project-specific work sequence with the contractor. The specified quantities, fastening layout and slope stability are not determined by this guide.',
      ],
    },
  ],
  boundary: 'The project designer must verify overall slope stability, drainage and erosion conditions, the specified infill, panel geometry, anchorage and edge treatment. No maximum slope angle, permissible flow velocity, anchor spacing, design life, project approval or performance guarantee is established here.',
  links: [
    { href: '/products/geocell/installation', label: 'Geocell installation checklist' },
    { href: '/products/geocell/calculator', label: 'Geocell quantity and cost calculator' },
    { href: '/products/geocell/specifications', label: 'Review geocell specifications and submittal requirements' },
    { href: '/products/geocell#specifications', label: 'Compare PCA reference grades and dimensions' },
    { href: '/products/geocell/road-base', label: 'Geocell for road base and access roads' },
    { href: '/cases#geocell-applications', label: 'Other geocell applications' },
  ],
}

export default function SlopeProtectionGuidePage() {
  return <ApplicationGuide guide={guide}>
    <section className="mb-8 grid sm:grid-cols-2 items-center gap-6">
      <ArchivePhoto name="bank" />
      <div>
        <h2 className="text-2xl font-heading font-bold text-slate-rock-700">Where does bank protection start and end?</h2>
        <p className="mt-3 leading-relaxed text-slate-rock-600">A site photo helps explain the bank profile. Mark the crest, toe and proposed coverage limits on a section. Include high and low water levels if the slope meets water.</p>
        <a href="/cases#field-edge" className="mt-3 inline-flex items-center min-h-[44px] underline underline-offset-4 text-eco-forest-800">Review the waterline example →</a>
      </div>
    </section>
    <section id="embankment-bid" className="mb-8 scroll-mt-28 rounded-card border border-slate-rock-100 bg-white p-5 sm:p-7">
      <h2 className="text-2xl font-heading font-bold text-slate-rock-700">How do I price geocell for an embankment slope repair?</h2>
      <p className="mt-3 leading-relaxed">The City of Clarkston, Georgia, listed 150 ft² for geocell supply and installation on the Norman Road dam embankment. A separate item listed 150 ft² of vegetative blanket. The geocell line still covers only 150 ft².</p>
      <p className="mt-3 leading-relaxed">Keep the bid unit on your request. Ask the supplier to break out panels, connections, anchors and freight. Check who provides infill and labor before comparing a materials quote with an installed unit rate. Use the engineer’s slope detail to check treatment limits and anchorage.</p>
      <a href="https://www.clarkstonga.gov/sites/default/files/uploads/rfp/city-of-clarkston-dam-repairs-request-for-quotes.pdf-for-submiital-for-quotes.pdf#page=17" className="inline-flex min-h-[44px] items-center underline underline-offset-4 text-eco-forest-800 font-medium">City of Clarkston bid schedule, items 3 and 4 (PDF) ↗</a>
      <p className="text-sm leading-relaxed text-slate-rock-600">This example illustrates scope and units only. It provides no evidence of SylvaGeo involvement, product approval or suitability for dam works.</p>
      <a href="/downloads/geocell-bid-comparison.csv" download className="mt-3 inline-flex min-h-[44px] items-center text-eco-forest-800 underline underline-offset-4">Download the panel, anchor and freight worksheet (CSV)</a>
    </section>
  </ApplicationGuide>
}
