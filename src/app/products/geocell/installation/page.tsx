import type { Metadata } from 'next'
import { ArchivePhoto } from '@/components/sections/GeocellField'
import { ApplicationGuide, type ApplicationGuideData } from '@/components/sections/ApplicationGuide'

const path = '/products/geocell/installation'
const title = 'Geocell Installation for Roads and Slopes'
const description = 'Plan geocell installation with a preconstruction checklist covering panel layout, infill, connections, anchorage, inspection and technical documents.'

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: 'https://www.sylvageo.com' + path },
  openGraph: { title: title + ' | SylvaGeo', description, url: 'https://www.sylvageo.com' + path },
}

const guide: ApplicationGuideData = {
  path,
  parent: { name: 'PCA Geocell', path: '/products/geocell' },
  heading: title,
  intro: 'Use this checklist to coordinate the installer, designer and supplier before materials arrive. Check the current instructions for the exact panel and connection system on the project.',
  inquiryHref: '/contact?product=geocell&intent=documents',
  inquiryLabel: 'Request geocell documentation',
  quickLink: { href: '/products/geocell/calculator', label: 'Estimate coverage from dimensions →' },
  sections: [
    {
      heading: 'Before delivery: read the bid item and the detail together',
      paragraphs: ['Check whether the bill measures square feet, square yards or square metres. A bid quantity of 800 yd² means 7,200 ft². It does not establish how many panels to buy. Check the limits of payment, slope measurement basis, overlaps and whether accessories, infill and placement are included.'],
      items: [
        { name: 'Receiving', detail: 'Compare the bundle tags with the approved model, order quantity and drawing revision. Photograph any torn straps, damaged walls or suspect welds before separating affected bundles for review.' },
        { name: 'First expanded panel', detail: 'Record the measured overall length, width and orientation beside the drawing dimensions. A matching cell height alone does not verify coverage. Confirm connection and edge details before repeating the layout.' },
        { name: 'Before concealment', detail: 'Keep dated photos of joints, edge restraints and any specified anchor or tendon connections. Record the location, approved detail and any variations for the inspector.' },
      ],
    },
    {
      heading: 'What to verify before installation',
      paragraphs: ['Match the drawing revision to the delivered panels. Record the material identification, cell height, weld spacing, expanded dimensions and connection details before accepting a substitution.'],
      items: [
        { name: 'Site preparation', detail: 'Confirm the required surface profile, drainage, foundation acceptance and any separator or reinforcement layers with the project team.' },
        { name: 'Panel layout', detail: 'Check expansion direction, specified panel dimensions, joints, cut panels and transitions. Ask for a detail wherever the drawing and supplied connector differ.' },
        { name: 'Infill and inspection', detail: 'Agree on fill grading, placement, equipment restrictions, compaction criteria and inspection records. Identify the checks that must be signed off before the cells are covered.' },
      ],
    },
    {
      heading: 'Road base and access road installation',
      paragraphs: ['Check the approved road section at straight runs, bends and changes in width. Before work starts, agree how the team will verify expanded coverage, adjacent panel connections and finished levels. Confirm the approved construction traffic sequence and protective cover requirements.'],
    },
    {
      heading: 'Slope protection installation',
      paragraphs: ['Check the slope-face dimensions, drainage paths, crest and toe details against the drawings. Verify the specified anchors, tendons, connectors, edge restraints and infill with the designer. Record the installed fastening layout before covering it. Escalate changes in ground conditions or runoff for review.'],
    },
    {
      heading: 'What to request from the supplier',
      paragraphs: ['Identify the panel model and drawing revision. Ask for applicable installation instructions, connection details, packing identification and any required inspection forms. List separately sourced components so the team can verify compatibility.'],
    },
  ],
  boundary: 'Use the approved method statement and site safety plan for field work. The qualified project team sets anchorage, compaction, loading and stability requirements.',
  links: [
    { href: '/products/geocell#specifications', label: 'Compare PCA grades and cell dimensions' },
    { href: '/products/geocell/road-base', label: 'Road base and access road procurement' },
    { href: '/products/geocell/slope-protection', label: 'Slope protection and erosion control' },
    { href: '/products/geocell/calculator', label: 'Calculate geocell panel quantities' },
    { href: '/products/geocell/specifications', label: 'Review material tests and dimensional tolerances' },
  ],
}

export default function GuidePage() {
  return <ApplicationGuide guide={guide}>
    <aside className="mb-7 text-slate-rock-600 leading-relaxed">Scope checked December 25, 2026 against the <a className="underline" href="https://store.astm.org/d8269-21.html">ASTM D8269 guide scope</a>, <a className="underline" href="https://dot.ca.gov/programs/design/lap-erosion-control-design/tool-1-lap-erosion-control-toolbox/tool-1v-22-cellular-confinement">Caltrans slope guidance</a> and <a className="underline" href="https://xfer.services.ncdot.gov/dsplan/2026%20Highway%20Letting/03-17-26/Plans%20and%20Proposals/MECKLENBURG_HL-0025_C205013/Project%20Proposal%20Addendum1.pdf#page=103">NCDOT HL-0025</a>. That contract specifies approved products and seeded compost. Review each tender separately. These sources do not establish SylvaGeo approval.</aside>
    <section id="field-details" className="mb-4 scroll-mt-24">
      <h2 className="text-2xl font-heading font-bold text-slate-rock-700">Geocell installation details in the field</h2>
      <div className="grid sm:grid-cols-2 gap-6 my-5">
        <ArchivePhoto name="cells" />
        <ArchivePhoto name="pin" />
      </div>
      <p className="leading-relaxed text-slate-rock-600">When requesting components, specify wall perforation separately from cell height. List pins for securing panels and connectors for joining adjacent panels as separate items. Use the approved fixing schedule for size, spacing and quantity.</p>
    </section>
    <a href="/cases#field-bend" className="inline-flex items-center min-h-[44px] mb-6 underline underline-offset-4 text-eco-forest-800">See how to measure each bank at a channel bend →</a>
  </ApplicationGuide>
}
