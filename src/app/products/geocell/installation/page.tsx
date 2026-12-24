import type { Metadata } from 'next'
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
  sections: [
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
  return <ApplicationGuide guide={guide} />
}
