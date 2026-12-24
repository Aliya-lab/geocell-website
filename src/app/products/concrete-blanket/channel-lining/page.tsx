import type { Metadata } from 'next'
import { ApplicationGuide, type ApplicationGuideData } from '@/components/sections/ApplicationGuide'

const path = '/products/concrete-blanket/channel-lining'
const title = 'GCCM Channel and Ditch Lining Procurement Guide'
const description = 'Prepare a GCCM Concrete Blanket quote for civil drainage channels and ditches. Check lining area, thickness, membrane requirements, installation inputs and delivery.'

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: 'https://www.sylvageo.com' + path },
  openGraph: { title: title + ' | SylvaGeo', description, url: 'https://www.sylvageo.com' + path },
}

const guide: ApplicationGuideData = {
  path,
  parent: { name: 'Concrete Blanket', path: '/products/concrete-blanket' },
  heading: 'GCCM for Channel and Ditch Lining',
  intro: 'A procurement guide for civil drainage contractors, water infrastructure buyers and distributors reviewing Concrete Blanket for channel lining, ditch lining and surface erosion protection. Prepare the project information needed for a material quote.',
  inquiryHref: '/contact?product=concrete-blanket&application=Channel+Lining',
  inquiryLabel: 'Request a GCCM channel lining quote',
  sections: [
    {
      heading: 'Standard uncoated GCCM and channel requirements',
      paragraphs: [
        'Concrete Blanket is a geosynthetic cementitious composite mat (GCCM), supplied dry in rolls and hydrated after placement. SylvaGeo offers the standard uncoated 6, 10 and 15 mm range for review against civil drainage and erosion-control requirements. The standard product has no membrane.',
        'Distinguish surface protection from liquid containment or seepage control in the specification. If a bonded membrane or separate barrier is needed, specify this requirement explicitly and request the relevant construction and documentation for separate review.',
      ],
    },
    {
      heading: 'Channel lining RFQ checklist',
      items: [
        { name: 'Channel profile and lining area', detail: 'Drawings or measured length, base width, side slopes, transitions and areas requiring coverage. State the net lining area and separately the material quantity including project-specified overlap and cutting allowances.' },
        { name: 'Required thickness and construction', detail: 'Specified 6, 10 or 15 mm thickness if within the standard range, proposed roll dimensions, substrate and any membrane or chemical-resistance requirement. Ask for the applicable data sheet if the specification is not yet final.' },
        { name: 'Flow, substrate and fixing', detail: 'Flow and erosion conditions, the prepared stable substrate, joint layout, crest/toe details and fixing requirements from the designer. Identify separate installation accessories to be quoted.' },
        { name: 'Handling and installation logistics', detail: 'Site and vehicle access, unloading constraints, available handling equipment, water supply, storage arrangements and the installation window. Check actual packed roll dimensions and weights for the order.' },
        { name: 'Documentation and delivery', detail: 'Required test methods, technical submittal, safety documentation, destination and required date. For Australian projects, provide the state and postcode or intended port and note remote site access if applicable.' },
      ],
    },
    {
      heading: 'Compare channel lining material costs and quoted quantities',
      paragraphs: [
        'Compare quotations against the same net lining area and project-specific material allowances, including planned joints, terminations and cutting. Confirm whether the quoted unit is square metres of supplied material or completed lining area, and whether accessories and transport are included.',
        'For a conforming material comparison, request the supplied roll area and roll count, unit price, packing and transport scope separately. Check whether unloading, fixing accessories, field cutting and jointing are included or part of the contractor’s installation scope. For example, a schedule specifying 1,000 m² net coverage and a designer-specified additional 60 m² requires a quote for 1,060 m² before rounding to the agreed roll configuration. This example shows quantity accounting only; it is not a recommended allowance.',
        'Check the specified construction, current technical documents, roll configuration and the applicable project requirements before selection. Thickness alone does not establish an ASTM Type I, II or III classification. Availability, price, commercial terms and delivery arrangements are confirmed for the individual inquiry.',
      ],
    },
  ],
  boundary: 'This guide supports material procurement, not hydraulic or geotechnical design. The designer must verify slope stability, lining suitability, flow conditions, layout, fixing and any separate seepage-control measures. Follow the applicable installation guide and Safety Data Sheet. No waterproofing, classification, design life or local inventory commitment is implied.',
  links: [
    { href: '/products/concrete-blanket#specifications', label: 'Review standard 6, 10 and 15 mm GCCM specifications' },
    { href: '/products/concrete-blanket#download-installation-guide', label: 'Request the applicable installation guide' },
    { href: '/products/concrete-blanket#downloads', label: 'Review available technical and compliance documents' },
    { href: '/cases#gccm-applications', label: 'Review other GCCM applications' },
  ],
}

export default function ChannelLiningGuidePage() {
  return <ApplicationGuide guide={guide} />
}
