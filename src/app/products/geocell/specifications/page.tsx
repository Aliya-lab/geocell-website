import { SourceNote } from '@/components/sections/SourceNote'
import type { Metadata } from 'next'
import { ApplicationGuide, type ApplicationGuideData } from '@/components/sections/ApplicationGuide'

const path = '/products/geocell/specifications'
const title = 'Geocell Specifications and Technical Submittals'
const description = 'Check PCA geocell specifications, submittal availability, drawing revisions and test report requirements before requesting a project bid or alternate review.'

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: 'https://www.sylvageo.com' + path },
  openGraph: { title: title + ' | SylvaGeo', description, url: 'https://www.sylvageo.com' + path },
}

// Reference dimensions and tolerances: Geocell Dimension.pdf, p. 1;
// grade and method distinctions: Geocell Specification.pdf, original A–D columns, p. 1;
// nominal geometry: Geocell Models.pdf, p. 1. Not a batch certificate or binding TDS.
const guide: ApplicationGuideData = {
  path,
  parent: { name: 'PCA Geocell', path: '/products/geocell' },
  heading: title,
  intro: 'A technical procurement reference for engineers, estimators and geosynthetic distributors. Use the material grade, expanded panel dimensions and required test methods to prepare comparable geocell quotations and technical submittals.',
  inquiryHref: '/contact?product=geocell&intent=documents',
  inquiryLabel: 'Request geocell technical documentation',
  quickLink: { href: '#submittal-status', label: 'Check document availability →' },
  sections: [
    {
      heading: 'Material grade is not cell geometry',
      paragraphs: [
        'SylvaGeo lists PCA geocell reference grades A–D. The grade describes material and weld properties; cell height, weld spacing and expanded panel geometry are separate ordering parameters. Neither the grade nor the panel dimensions alone establish suitability for a particular load or slope.',
        'If a specification names HDPE geocell, PCA or another polymer, send the exact requirement. The material currently described on this website is PCA. A material substitution, alternate grade or compliance decision requires the project’s acceptance; it is not implied by a similar panel shape.',
      ],
      items: [
        { name: 'Material tensile yield strength', detail: 'The original grade reference identifies ASTM D638 / ISO 527. Check the method and specimen preparation before comparing polymer or strip results.' },
        { name: 'Single-pull weld peel strength', detail: 'The source lists GB/T 19274 and ISO 13426-1 Method B. In ISO 13426-1:2019, Method B measures peeling. Confirm the edition and specimen width before comparing results.' },
        { name: 'Double-pull junction reference', detail: 'The source sheet calls this a double-pull test and cites Method C without an edition. ISO 13426-1:2019 classifies C1 and C2 as splitting tests. The listed values are unverified for C1 or C2. Request the report showing the edition, fixture, loading direction and failure mode before using them for acceptance.' },
      ],
    },
    {
      heading: 'Reference dimensional tolerances',
      paragraphs: [
        'The original dimensional reference lists percentage tolerances for nominal cell dimensions. These are source-reference values, not confirmed contractual tolerances, acceptance of the current production batch or a statement of stock. Confirm the approved order drawing and actual inspection criteria before purchasing.',
      ],
      items: [
        { name: 'Cell height (H)', detail: 'H up to and including 100 mm: ±1%; above 100 mm through 200 mm: ±2%.' },
        { name: 'Weld spacing (A)', detail: 'From 330 mm up to but not including 800 mm: ±2.5%. This is a reference tolerance range, not a list of supplied spacings.' },
        { name: 'Nominal cell length × width', detail: '±3% as listed in the dimensional reference. Confirm expanded shape and measurement procedure in the order drawing.' },
        { name: 'Cell area', detail: '±1% as listed in the dimensional reference. Confirm the applicable measurement basis and panel configuration.' },
      ],
    },
    {
      heading: 'Technical submittal and acceptance checklist',
      items: [
        { name: 'Product identification', detail: 'Request the current order-specific data sheet and drawing identifying material, grade, cell height, weld spacing, expanded dimensions, finish and perforation.' },
        { name: 'Test documentation', detail: 'List the exact tests, methods, units, acceptance criteria, report scope and any batch traceability requirements. Ask whether the reports apply to the specified material and configuration.' },
        { name: 'Panel and quantity schedule', detail: 'Confirm how panel coverage is measured, the number of panels and separately specified connections or accessories. Compare the same geometry and quantity basis across quotations.' },
        { name: 'Packing and receiving', detail: 'Request order-specific packing dimensions, weights, identification and handling information; specify the destination and any inspection or documentation deadline.' },
      ],
      paragraphs: [
        'Review the reference A–D material properties and nominal panel geometry on the product page. Request applicable product documents for actual grade and order configuration rather than relying on retired PDF copies or unrelated supplier test reports.',
      ],
    },
  ],
  boundary: 'Reference values and named test methods do not establish certification, agency approval, contractual acceptance criteria, a particular service life or equivalent performance to another material. The project designer and buyer determine the required specification and applicable evidence.',
  links: [
    { href: '/products/geocell#bulk-orders', label: 'Project bids and distributor bulk orders' },
    { href: '/products/geocell/cost', label: 'Geocell cost per square foot and per m²' },
    { href: '/products/geocell/installation', label: 'Geocell installation checklist' },
    { href: '/products/geocell#specifications', label: 'Compare A–D reference grade values and panel geometry' },
    { href: '/products/geocell#downloads', label: 'Request order-specific data sheets and test documentation' },
    { href: '/products/geocell/road-base', label: 'Commercial road base and access road requirements' },
    { href: '/products/geocell/slope-protection', label: 'Erosion control and slope protection requirements' },
  ],
}

export default function GeocellSpecificationsPage() {
  return <ApplicationGuide guide={guide}>
    <section id="submittal-status" className="mb-8 scroll-mt-28">
      <h2 className="text-2xl font-heading font-bold text-slate-rock-700">Which geocell submittals are available for my bid?</h2>
      <p className="mt-3 leading-relaxed">Start with the specification section, drawing revision and submittal deadline. If the bid names HDPE, check whether the reviewer will consider PCA as an alternate before pricing it as an approved equal.</p>
      <table className="mt-4 w-full table-fixed text-left text-sm leading-relaxed [overflow-wrap:anywhere]">
        <caption className="sr-only">Geocell document status and review requirements</caption>
        <thead className="bg-slate-rock-700 text-white">
          <tr><th scope="col" className="w-[38%] p-3">Document</th><th scope="col" className="p-3">Availability and next step</th></tr>
        </thead>
        <tbody className="align-top divide-y divide-slate-rock-100">
          <tr><th scope="row" className="p-3">Grade and size tables</th><td className="p-3"><strong>Public reference.</strong> <a className="underline underline-offset-4 text-eco-forest-800" href="/products/geocell#specifications">View grade values and panel geometry</a> separately.</td></tr>
          <tr className="bg-pearl-grey"><th scope="row" className="p-3">Product data sheet and drawing</th><td className="p-3"><strong>Check by configuration.</strong> Specify height, weld spacing, surface and perforation. Ask for the matching revision.</td></tr>
          <tr><th scope="row" className="p-3">Independent test report</th><td className="p-3"><strong>Coverage unconfirmed.</strong> Request the lab, report number, sample identity, method edition and results for the proposed product. A grade table cannot certify a lot.</td></tr>
          <tr className="bg-pearl-grey"><th scope="row" className="p-3">Origin and traceability</th><td className="p-3"><strong>Project review required.</strong> Share the origin clause and inspection requirements. Confirm eligibility before bidding.</td></tr>
        </tbody>
      </table>
      <a className="mt-3 inline-flex min-h-[48px] items-center underline underline-offset-4 text-eco-forest-800" href="/contact?product=geocell&amp;intent=documents">Check documents for my specification →</a>
    </section>
    <SourceNote
      path="/products/geocell/specifications"
      title="How to read the test data"
      summary="Read material tensile yield in MPa and junction results in kN/m. ISO 13426-1:2019 distinguishes peeling (B) from splitting (C1 and C2). The source does not identify a C1 or C2 configuration for its double-pull values."
      source="Geocell Specification, p. 1 (reference values), Geocell Dimension, p. 1 (tolerances) and ISO 13426-1:2019, sections 4.3–4.4 (terminology). These references do not certify a batch."
      href="/products/geocell#specifications"
      label="View the grade and geometry tables"
    />
    <a className="inline-flex min-h-[44px] items-center text-eco-forest-800 underline underline-offset-4" href="https://www.iso.org/standard/69497.html">ISO 13426-1:2019 · Geocell junction test standard</a>
  </ApplicationGuide>
}
