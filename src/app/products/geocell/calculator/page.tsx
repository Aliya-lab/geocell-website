import { SourceNote } from '@/components/sections/SourceNote'
import { ProjectTakeoff } from './ProjectTakeoff'
import type { Metadata } from 'next'
import { ApplicationGuide, type ApplicationGuideData } from '@/components/sections/ApplicationGuide'
import { PanelCalculator } from './PanelCalculator'

const path = '/products/geocell/calculator'
const title = 'Geocell Calculator for Panel Quantity and Cost'
const description = 'Estimate geocell coverage from road or slope dimensions, or enter square yards from a bid. See a sample panel count and request pricing.'

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: 'https://www.sylvageo.com' + path },
  openGraph: { title: title + ' | SylvaGeo', description, url: 'https://www.sylvageo.com' + path },
}

const guide: ApplicationGuideData = {
  path,
  parent: { name: 'PCA Geocell', path: '/products/geocell' },
  heading: title,
  intro: 'Enter road dimensions or slope measurements to get net coverage without knowing the panel size. If you have a quote, check its quantities and material subtotal below.',
  inquiryHref: '/contact?product=geocell',
  inquiryLabel: 'Request a geocell quote',
  quickLink: { href: '#estimate', label: 'Go to calculator ↓' },
  sections: [
    {
      heading: 'How do I convert a geocell bid from square yards to square feet?',
      paragraphs: ['One square yard (SY) equals 9 square feet. Select Known net area and Square yards to check a bid item. For example, 800 SY covers 7,200 ft², or about 668.9 m². Use the specified installation area, excluding any duplicate sections. Check cutting and layout allowances separately.'],
    },
    { heading: 'What does the reference count mean?', paragraphs: ['A 60 m × 5 m access road has 300 m² of net area. At an illustrative expanded footprint of 5.20 × 11.20 m (58.24 m²), 300 ÷ 58.24 rounds up to six panels by area. The panel may need cutting even when the area is sufficient. This example uses the 712 mm spacing, 100 mm height row of our model schedule solely for arithmetic. It makes no grade, load or availability recommendation.', 'For a straight uniform slope, use measured face length or the square root of horizontal run squared plus vertical rise squared. Multiply by width along the contour. Measure benches, transitions and returns separately. For example, a 3 m rise and 4 m run give a 5 m face, so 20 m of width covers 100 m².'] },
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
    { href: '/products/geocell/cost#compare-costs', label: 'Compare gravel and geocell road budgets' },
    { href: '/products/geocell/road-base', label: 'Measure a gravel access road with turnouts' },
    { href: '/products/geocell#specifications', label: 'Compare PCA grades and cell dimensions' },
    { href: '/products/geocell/cost', label: 'Compare geocell cost per square foot and per square metre' },
    { href: '/products/geocell/installation', label: 'Check geocell installation requirements' },
    { href: '/products/geocell/specifications', label: 'Review material tests and dimensional tolerances' },
  ],
}

export default function GuidePage() {
  return <ApplicationGuide guide={guide}>
    <ProjectTakeoff />
    <PanelCalculator />
    <SourceNote
      path="/products/geocell/calculator"
      title="Panel count by area"
      summary="Divide net installation area by the expanded coverage of one quoted panel in the same units. Round up once. Check cuts and layout separately before ordering."
      source="SylvaGeo area calculation. The sample uses 5.20 × 11.20 m from Geocell Models, p. 1. This example does not specify a panel for your site."
      href="/products/geocell#reference"
      label="Check the geometry reference"
    />
  </ApplicationGuide>
}
