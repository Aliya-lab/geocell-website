import { SourceNote } from '@/components/sections/SourceNote'
import type { Metadata } from 'next'
import { ApplicationGuide, type ApplicationGuideData } from '@/components/sections/ApplicationGuide'

const path = '/products/geocell/specifications'
const title = 'Geocell Specifications and Technical Submittals'
const description = 'Read PCA geocell reference dimensions, tolerances and material test methods. Prepare a technical submittal request for a project-specific quotation.'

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
  sections: [
    {
      heading: 'Material grade is not cell geometry',
      paragraphs: [
        'SylvaGeo lists PCA geocell reference grades A–D. The grade describes material and weld properties; cell height, weld spacing and expanded panel geometry are separate ordering parameters. Neither the grade nor the panel dimensions alone establish suitability for a particular load or slope.',
        'If a specification names HDPE geocell, PCA or another polymer, send the exact requirement. The material currently described on this website is PCA. A material substitution, alternate grade or compliance decision requires the project’s acceptance; it is not implied by a similar panel shape.',
      ],
      items: [
        { name: 'Material tensile yield strength', detail: 'The original grade reference identifies ASTM D638 / ISO 527. Check the method and specimen preparation before comparing polymer or strip results.' },
        { name: 'Single-pull weld peel strength', detail: 'The reference lists GB/T 19274 / ISO 13426-1 Method B. Compare like test configurations and units, rather than treating weld strength as tensile yield strength.' },
        { name: 'Double-pull weld peel strength', detail: 'The reference lists ISO 13426-1 Method C separately. Confirm the project’s required method, acceptance criterion and applicable report.' },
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
    <SourceNote
      path="/products/geocell/specifications"
      title="How to read the test data"
      summary="Compare tensile yield in MPa and weld peel in kN/m. Match the pull configuration and method before comparing weld values. Ask for a report that covers the proposed material."
      source="Geocell Specification, p. 1 (tests) and Geocell Dimension, p. 1 (dimensional tolerances). These references do not certify a batch."
      href="/products/geocell#specifications"
      label="View the grade and geometry tables"
    />
  </ApplicationGuide>
}
