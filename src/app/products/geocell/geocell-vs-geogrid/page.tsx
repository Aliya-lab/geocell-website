import type { Metadata } from 'next'
import { ApplicationGuide, type ApplicationGuideData } from '@/components/sections/ApplicationGuide'

const path = '/products/geocell/geocell-vs-geogrid'
const title = 'Geocell vs Geogrid for Road Base Stabilization'
const description = 'Compare cellular confinement and planar reinforcement, read drawing callouts and prepare a like-for-like road base material inquiry.'

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: 'https://www.sylvageo.com' + path },
  openGraph: { title: title + ' | SylvaGeo', description, url: 'https://www.sylvageo.com' + path },
}

const guide: ApplicationGuideData = {
  path,
  parent: { name: 'PCA Geocell', path: '/products/geocell' },
  heading: title,
  intro: 'Geocell expands into three-dimensional cells that hold infill. Geogrid forms a planar grid with open apertures. Start by checking the function and layer position shown on the pavement section.',
  inquiryHref: '/contact?product=geocell&intent=documents',
  inquiryLabel: 'Request geocell documentation',
  quickLink: { href: '/products/geocell/calculator', label: 'Estimate the geocell area →' },
  sections: [
    {
      heading: 'Reading a US contractor’s takeoff',
      paragraphs: ['Suppose a 500 ft × 20 ft access road shows a geogrid layer under the base and geocell in a separate layer. Each full-width layer has 10,000 ft² of net coverage. Keep the two quantities separate. One does not offset the other.'],
      items: [
        { name: 'Planar grid line item', detail: 'Request roll width and length, permitted direction, overlap schedule and required junction or tensile test criteria. Price the rolls and any specified installation items.' },
        { name: 'Cellular confinement line item', detail: 'Request expanded panel dimensions, cell height, weld tests, connections and any edge treatment. Price infill, cover and placement separately when excluded from supply.' },
        { name: 'If the bid only says “ground grid”', detail: 'Request the drawing detail, material specification and accepted products before comparing a retail driveway grid with an engineered road system.' },
      ],
    },
    {
      heading: 'How the two systems differ',
      paragraphs: ['The distinction matters when an estimate simply lists “stabilization grid.” Ask for a section detail before counting panels or rolls.'],
      items: [
        { name: 'Geocell', detail: 'Cell walls confine the specified infill. Check the cell height, weld spacing, expanded panel coverage, seam properties, infill and panel connections.' },
        { name: 'Geogrid', detail: 'A planar network of ribs and junctions interacts with the surrounding material. Check the specified grid type, aperture geometry, orientation, strength requirements, roll dimensions and overlaps.' },
      ],
    },
    {
      heading: 'Can geocell replace geogrid?',
      paragraphs: ['A shared application or similar price per square foot does not establish interchangeability. A drawing can include both products in different layers. Ask the designer to review the complete pavement section, aggregate, drainage, subgrade and acceptance criteria before pricing an alternative.'],
    },
    {
      heading: 'How to compare bids for the same road',
      paragraphs: ['Check that both bids cover the same finished area, traffic requirements and approved section. Distinguish material quantities from installed costs.'],
      items: [
        { name: 'Drawing check', detail: 'If the detail calls for a grid under aggregate, confirm its specification and layer location. If it calls for infilled cells, confirm the cell and panel geometry. Resolve any conflict between the drawings and bill of quantities.' },
        { name: 'Quantity check', detail: 'Use expanded panel dimensions for geocell. For a roll-based grid, use the layout and specified overlaps. Price connections, accessories, infill and installation separately.' },
        { name: 'Material inquiry', detail: 'For a PCA geocell quote, send the relevant specification, dimensions, measured area and destination. Flag any alternative-material review required by the owner.' },
      ],
    },
  ],
  boundary: 'Only the project designer can approve changes to the specified system. SylvaGeo provides PCA geocell supply information. Project suitability and equivalent performance require separate review.',
  links: [
    { href: '/products/geocell#specifications', label: 'Compare PCA grades and cell dimensions' },
    { href: '/products/geocell/road-base', label: 'Road base and access road procurement' },
    { href: '/products/geocell/cost', label: 'Compare geocell cost per square foot and per square metre' },
    { href: '/products/geocell/specifications', label: 'Review material tests and dimensional tolerances' },
  ],
}

export default function GuidePage() {
  return <ApplicationGuide guide={guide} />
}
