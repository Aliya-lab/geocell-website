import type { Metadata } from 'next'
import { ApplicationGuide, type ApplicationGuideData } from '@/components/sections/ApplicationGuide'

const path = '/products/geocell/cost'
const title = 'Geocell Cost per Square Foot and per m²'
const description = 'Compare geocell panel prices by expanded coverage, check freight and accessory costs, and prepare a quotation request for road or slope projects.'

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: 'https://www.sylvageo.com' + path },
  openGraph: { title: title + ' | SylvaGeo', description, url: 'https://www.sylvageo.com' + path },
}

const guide: ApplicationGuideData = {
  path,
  parent: { name: 'PCA Geocell', path: '/products/geocell' },
  heading: title,
  intro: 'A price per panel only makes sense when you know how much area the panel covers. Use the expanded dimensions and a consistent delivery basis to compare offers.',
  inquiryHref: '/contact?product=geocell',
  inquiryLabel: 'Request a geocell quote',
  quickLink: { href: '/products/geocell/calculator', label: 'Calculate panel quantities →' },
  sections: [
    {
      heading: 'How to compare geocell prices',
      paragraphs: ['Divide the quoted panel price by its expanded coverage. A quote in USD per square metre converts to USD per square foot by multiplying by 0.09290304. To convert in the opposite direction, divide by 0.09290304.'],
      items: [
        { name: 'Material unit price', detail: 'Divide the total for panels alone by the supplied expanded area. Verify the polymer, grade, cell height, weld spacing and test requirements on both offers.' },
        { name: 'Delivered cost per project area', detail: 'Add the agreed accessories, packing, freight and applicable import costs once. Divide that total by the net area in the drawings. Check the named delivery point and what each supplier includes.' },
        { name: 'Installed cost', detail: 'Add local costs for preparation, infill, placement, equipment, labour and inspection to the delivered scope. Use the same project area for both bids.' },
      ],
    },
    {
      heading: 'Worked example for a road takeoff',
      paragraphs: ['Suppose a drawing shows 10,000 ft² and an offered panel covers 240 ft² when expanded. Dividing gives 41.67 panels, rounded up to 42, or 10,080 ft² supplied. If each panel costs P, the panel subtotal is 42 × P. Divide this subtotal by 10,000 for the material cost per project square foot. The 80 ft² difference comes from rounding alone. These are illustrative quantities, with no allowance for the actual layout.'],
    },
    {
      heading: 'What to send for a project price',
      paragraphs: ['Include your application, drawing units, area, grade or material specification, cell height, weld spacing, required accessories and delivery date. List the destination ZIP code or port and any documentation or origin requirements. If the design is preliminary, identify the assumptions you want priced separately.'],
      items: [
        { name: 'For a road', detail: 'State the lengths and widths of each section, including turnouts and transitions. Confirm which layers and connections belong in the material quote.' },
        { name: 'For a slope', detail: 'Use the measured face area. Identify crest and toe details, anchorage and other items to quote separately.' },
      ],
    },
  ],
  boundary: 'Actual prices, panel coverage, availability and shipping terms depend on the offer for your project. The project designer confirms the required system and layout.',
  links: [
    { href: '/products/geocell#specifications', label: 'Compare PCA grades and cell dimensions' },
    { href: '/products/geocell/calculator', label: 'Calculate geocell panel quantities' },
    { href: '/products/geocell/road-base', label: 'Road base and access road procurement' },
    { href: '/products/geocell/slope-protection', label: 'Slope protection and erosion control' },
    { href: '/products/geocell/specifications', label: 'Review material tests and dimensional tolerances' },
  ],
}

export default function GuidePage() {
  return <ApplicationGuide guide={guide} />
}
