import type { Metadata } from 'next'
import { ApplicationGuide, type ApplicationGuideData } from '@/components/sections/ApplicationGuide'
import { PanelCalculator } from './PanelCalculator'

const path = '/products/geocell/calculator'
const title = 'Geocell Calculator for Panel Quantity and Cost'
const description = 'Estimate whole geocell panels in square feet or square metres from expanded coverage. Use your own panel price and transfer quantities to an editable RFQ.'

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: 'https://www.sylvageo.com' + path },
  openGraph: { title: title + ' | SylvaGeo', description, url: 'https://www.sylvageo.com' + path },
}

const guide: ApplicationGuideData = {
  path,
  parent: { name: 'PCA Geocell', path: '/products/geocell' },
  heading: title,
  intro: 'Enter the area from your takeoff and the expanded coverage per panel. You can add your quoted unit price to estimate the material subtotal.',
  inquiryHref: '/contact?product=geocell',
  inquiryLabel: 'Request a geocell quote',
  quickLink: { href: '#estimate', label: 'Go to calculator ↓' },
  sections: [
    {
      heading: 'How the geocell calculator works',
      paragraphs: ['Divide the net area by the expanded area of one panel, then round up to a whole panel. Multiply by your price per panel for the material subtotal. For example, 1,000 m² divided by 48 m² gives 20.83 panels. The area estimate rounds up to 21 panels covering 1,008 m². These figures illustrate the arithmetic only.'],
    },
    {
      heading: 'Which area should I enter?',
      paragraphs: ['Use one unit system throughout. A cell opening describes a single cell. A panel contains many cells, and its expanded coverage comes from the panel drawing.'],
      items: [
        { name: 'Roads and pads', detail: 'For a rectangle use length × width. Split irregular surfaces into measured sections and exclude overlaps. Check whether cuts can be reused across sections.' },
        { name: 'Slopes', detail: 'Use the measured slope-face length × width for a rectangular face. A horizontal plan view can understate the area. Count separate faces and edge returns from the design.' },
        { name: 'Mixed panels', detail: 'Calculate each configuration separately. Confirm how adjoining panels connect and whether the layout requires more whole panels.' },
      ],
    },
  ],
  boundary: 'This area estimate excludes cutting allowances, fastening quantities, fill volume and design checks. Verify the final order quantity against an approved layout.',
  links: [
    { href: '/products/geocell#specifications', label: 'Compare PCA grades and cell dimensions' },
    { href: '/products/geocell/cost', label: 'Compare geocell cost per square foot and per square metre' },
    { href: '/products/geocell/installation', label: 'Check geocell installation requirements' },
    { href: '/products/geocell/specifications', label: 'Review material tests and dimensional tolerances' },
  ],
}

export default function GuidePage() {
  return <ApplicationGuide guide={guide}><PanelCalculator /></ApplicationGuide>
}
