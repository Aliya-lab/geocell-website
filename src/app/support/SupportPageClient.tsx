'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { cbSupport } from '@/data/concreteBlanket'

const cbSupportLinks = [
  { label: 'Installation Guide', href: '/products/concrete-blanket#download-installation-guide' },
  { label: 'FAQ', href: '/products/concrete-blanket#download-faq' },
  { label: 'Safety Data Sheet', href: '/products/concrete-blanket#download-sds' },
  { label: 'Installation Accessories', href: '/products/concrete-blanket#download-accessories' },
  { label: 'View Concrete Blanket', href: '/products/concrete-blanket' },
]

const faqs = [
  { q: 'What information helps identify a geocell grade?', a: 'Include the application, site conditions, required dimensions and any specified test methods. The project designer should confirm the final grade and installation details.' },
  { q: 'How do I compare strength values?', a: 'Check whether the value describes the polymer, the strip or the weld. Compare results for the same test method, specimen and units.' },
  { q: 'What determines the design life?', a: 'Exposure, material grade and project conditions matter. Include the required design period and environmental conditions when requesting supporting documentation.' },
  { q: 'What should I include in a quotation request?', a: 'Send the quantity, destination, cell height, weld spacing and required delivery date, if known.' },
]

function FAQItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-slate-rock-100">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="w-full flex items-center justify-between py-4 text-left focus:outline-none group"
      >
        <span className={`font-heading font-semibold text-base transition-colors duration-150 pr-4 ${
          open ? 'text-eco-forest-800' : 'text-slate-rock-700 group-hover:text-slate-rock-800'
        }`}>
          {q}
        </span>
        <svg
          className={`w-5 h-5 text-slate-rock-400 flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="pb-4 text-sm text-slate-rock-500 leading-relaxed">
          {a}
        </div>
      )}
    </div>
  )
}

function ProjectBrief() {
  const [application, setApplication] = useState('')
  const [load, setLoad] = useState('')
  const [soil, setSoil] = useState('')
  const fields = [
    { label: 'Application', value: application, update: setApplication, options: ['Slope Protection', 'Road Subgrade', 'Channel Lining', 'Retaining Wall', 'Mining Application', 'Other'] },
    { label: 'Expected load', value: load, update: setLoad, options: ['Light', 'Medium', 'Heavy', 'Unknown'] },
    { label: 'Soil condition', value: soil, update: setSoil, options: ['Firm', 'Medium', 'Soft', 'Unknown'] },
  ]
  return (
    <div className="max-w-lg mx-auto space-y-5">
      {fields.map(field => (
        <div key={field.label} className="block font-medium text-slate-rock-700">
          <label htmlFor={'brief-' + field.label.toLowerCase().replaceAll(' ', '-')}>{field.label}</label>
          <select id={'brief-' + field.label.toLowerCase().replaceAll(' ', '-')} className="block w-full mt-2 bg-white p-3 rounded-btn border border-slate-rock-300" value={field.value} onChange={e => field.update(e.target.value)}>
            <option value="">Select an option</option>
            {field.options.map(option => <option key={option}>{option}</option>)}
          </select>
        </div>
      ))}
      {application && load && soil && (
        <div aria-live="polite">
          <p className="mb-4">Review these details on the contact form before submitting. Your project designer should confirm the final selection.</p>
          <Button variant="primary" fullWidth href={'/contact?' + new URLSearchParams({ product: 'geocell', application, load, soil }).toString()}>Review inquiry</Button>
        </div>
      )}
    </div>
  )
}

export function SupportPageClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <>
      {/* Banner */}
      <div className="bg-slate-rock-700 py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h1 className="text-4xl font-heading font-bold text-white">Technical Support</h1>
          <p className="text-slate-rock-200 mt-3 max-w-xl mx-auto">
            Geocell specifications, project inquiries and installation documents
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-16 space-y-16">
        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-heading font-bold text-slate-rock-700 mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="max-w-2xl mx-auto">
            {faqs.map((faq, idx) => (
              <FAQItem
                key={idx}
                q={faq.q}
                a={faq.a}
                open={openFaq === idx}
                onToggle={() => setOpenFaq(openFaq === idx ? null : idx)}
              />
            ))}
          </div>
        </section>

        <section className="border border-slate-rock-100 rounded-card p-6 md:p-8">
          <h2 className="text-2xl font-heading font-bold text-slate-rock-700 mb-3">Geocell procurement resources</h2>
          <div className="flex flex-col items-start gap-1">
            <Link href="/products/geocell/specifications" className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">Specifications, dimensional tolerances and technical submittals</Link>
            <Link href="/products/geocell/slope-protection" className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">Erosion control and slope protection procurement guide</Link>
            <Link href="/products/geocell/road-base" className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">Road base and access road procurement guide</Link>
            <Link href="/products/geocell/cost" className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">Geocell cost per square foot and per m²</Link>
            <Link href="/products/geocell/calculator" className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">Geocell quantity and cost calculator</Link>
            <Link href="/products/geocell/installation" className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">Geocell installation checklist</Link>
            <Link href="/products/geocell/geocell-vs-geogrid" className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">Geocell vs geogrid for road base</Link>
          </div>
        </section>

        {/* Selection Wizard */}
        <section id="project-brief" className="scroll-mt-24 bg-pearl-grey rounded-card p-8 md:p-12">
          <h2 className="text-2xl font-heading font-bold text-slate-rock-700 mb-2 text-center">
            Geocell Project Inquiry
          </h2>
          <p className="text-slate-rock-500 text-center mb-10">
            Describe your site and loading conditions for a product discussion.
          </p>
          <ProjectBrief />
        </section>

        {/* Installation Steps */}
        <section>
          <h2 className="text-2xl font-heading font-bold text-slate-rock-700 mb-8 text-center">
            Installation overview
          </h2>
          <p className="text-sm text-slate-rock-600 text-center max-w-2xl mx-auto mb-5">General sequence only. Follow the approved project design, installation instructions and site safety requirements.</p>
          <div className="space-y-8 max-w-2xl mx-auto">
            {[
              { step: 1, title: 'Site Preparation', desc: 'Clear and grade the subgrade to the design elevation. Ensure uniform compaction and correct moisture content.' },
              { step: 2, title: 'Geocell Panel Expansion', desc: 'Expand the geocell panel accordion-style. Anchor the leading edge with anchors or stakes at specified intervals.' },
              { step: 3, title: 'Cell Anchoring', desc: 'Follow the project drawings for anchor type, position and spacing.' },
              { step: 4, title: 'Cell Infill', desc: 'Fill cells with approved fill material (soil, aggregate, or concrete). Compact to specified density.' },
              { step: 5, title: 'Final Inspection', desc: 'Verify cell alignment, infill levels, and anchorage. Check for any surface irregularities before handover.' },
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <div className="w-8 h-8 bg-eco-forest-800 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {item.step}
                </div>
                <div className="pt-1">
                  <h3 className="font-heading font-semibold text-slate-rock-700">{item.title}</h3>
                  <p className="text-sm text-slate-rock-500 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="border border-slate-rock-100 rounded-card shadow-card p-6 md:p-8">
          <h2 className="text-2xl font-heading font-bold text-slate-rock-700 mb-4">
            {cbSupport.heading}
          </h2>
          <p className="text-sm text-slate-rock-600 leading-relaxed max-w-3xl">{cbSupport.text}</p>
          <ul className="mt-4 flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2">
            {cbSupportLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-sm text-eco-forest-800 font-medium hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
