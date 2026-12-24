'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { SpecTable } from '@/components/ui/SpecTable'
import { Button } from '@/components/ui/Button'
import { geocellProducts } from '@/data/geocell'

const subNavLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Specifications', href: '#specifications' },
  { label: 'Applications', href: '#applications' },
  { label: 'Downloads', href: '#downloads' },
]

function SubNav({ activeSection }: { activeSection: string }) {
  return (
    <div className="sticky top-16 z-40 bg-white border-b border-slate-rock-100 shadow-sm">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex overflow-x-auto gap-5">
          {subNavLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium whitespace-nowrap min-h-[48px] inline-flex items-center border-b-2 transition-colors duration-150 ${
                activeSection === link.label
                  ? 'text-eco-forest-800 border-eco-forest-800'
                  : 'text-slate-rock-500 border-transparent hover:text-slate-rock-700'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export function GeocellPageClient() {
  const [activeSection, setActiveSection] = useState('Overview')
  const [selectedModels, setSelectedModels] = useState<string[]>([])

  // Intersection Observer for active section
  useEffect(() => {
    const sectionIds = ['overview', 'specifications', 'applications', 'downloads']
    const observers: IntersectionObserver[] = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id.charAt(0).toUpperCase() + id.slice(1))
          }
        },
        { threshold: 0.3, rootMargin: '-80px 0px -60% 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const toggleModel = (id: string) => {
    setSelectedModels((prev) =>
      prev.includes(id)
        ? prev.filter((m) => m !== id)
        : prev.length < 3
        ? [...prev, id]
        : prev
    )
  }

  const comparisonProducts = selectedModels.length >= 2
    ? geocellProducts.filter((p) => selectedModels.includes(p.id))
    : []

  return (
    <>
      {/* Page Banner */}
      <div className="bg-slate-rock-700 py-8 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <h1 className="text-[1.75rem] leading-tight sm:text-4xl font-heading font-bold text-white text-center">
            PCA Geocell for Ground Stabilization and Erosion Control
          </h1>
          <p className="text-slate-rock-200 text-center mt-3 max-w-xl mx-auto">
            Cellular confinement panels for road base stabilization, slope protection and channel lining. Compare material grades, panel geometry and procurement requirements.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-5 md:mt-7">
            <Button variant="primary" href="/contact?product=geocell" className="min-h-[48px]">
              Request a geocell quote
            </Button>
            <a href="#specifications" className="inline-flex min-h-[48px] items-center justify-center px-6 py-3 border-2 border-white rounded-btn text-white font-medium hover:bg-white hover:text-slate-rock-700">
              Compare grades and sizes
            </a>
          </div>
          <a href="#downloads" className="flex justify-center items-center min-h-[44px] mt-2 text-white text-sm font-medium underline underline-offset-4">Request technical documents</a>
        </div>
      </div>

      <SubNav activeSection={activeSection} />

      <div className="max-w-[1200px] mx-auto px-6 pb-20">
        {/* Overview Section */}
        <section id="overview" className="py-16 scroll-mt-32">
          <h2 className="text-2xl font-heading font-bold text-slate-rock-700 mb-8">
            PCA geocell cellular confinement system
          </h2>

          <p className="text-slate-rock-600 leading-relaxed mb-3">Geocell is an expandable three-dimensional cellular confinement system. The interconnected cells confine the specified infill, such as soil or aggregate. SylvaGeo supplies polymer nano-composite alloy (PCA) geocell through manufacturing partners for contractors, distributors and civil infrastructure buyers.</p>
          <p className="text-sm text-slate-rock-600 mb-4">Images illustrate product form; they do not establish grade or project attribution.</p>

          {/* Hero Image */}
          <div className="aspect-video rounded-card border border-slate-rock-50 overflow-hidden mb-10">
            <Image
              src="/images/product-hero.webp"
              alt="PCA Geocell Product Line"
              width={1280}
              height={720}
              className="w-full h-full object-cover"
            />
          </div>

          {/* 4 Model Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {geocellProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-slate-rock-50 rounded-card shadow-card overflow-hidden hover:shadow-card-hover transition-shadow duration-200"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-rock-50">
                  <Image
                    src={`/images/product-type-${product.type.toLowerCase()}.webp`}
                    alt="Geocell product illustration"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-eco-forest-800 text-white text-xs font-semibold px-3 py-1 rounded-tag">
                      Type {product.type}
                    </span>
                    <span className="text-xs text-slate-rock-400">
                      {product.yieldStrength}
                    </span>
                  </div>
                  <h3 className="font-heading font-semibold text-slate-rock-700 text-sm mb-2">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-rock-500 mb-3 line-clamp-2">
                    Material tensile yield strength
                  </p>
                  <a
                    href="#specifications"
                    className="text-eco-forest-800 text-xs font-medium hover:text-eco-forest-900 underline"
                  >
                    View Specs →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Specifications Section */}
        <section id="specifications" className="py-16 border-t border-slate-rock-100 scroll-mt-32">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <h2 className="text-2xl font-heading font-bold text-slate-rock-700">
              Grade comparison
            </h2>
            <span aria-live="polite">Selected ({selectedModels.length}/3)</span>
          </div>

          {/* Model Selector for Comparison */}
          <div className="bg-slate-rock-50 rounded-card p-4 mb-6 flex flex-wrap gap-3">
            <span className="text-sm font-medium text-slate-rock-600 self-center">Select models to compare:</span>
            {geocellProducts.map((p) => (
              <label key={p.id} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedModels.includes(p.id)}
                  onChange={() => toggleModel(p.id)}
                  disabled={!selectedModels.includes(p.id) && selectedModels.length >= 3}
                  className="w-4 h-4 accent-eco-forest-800"
                />
                <span className="text-sm text-slate-rock-700">Type {p.type}</span>
              </label>
            ))}
          </div>

          {comparisonProducts.length >= 2 ? (
            <div className="mb-8">
              <h3 className="text-lg font-heading font-semibold text-slate-rock-700 mb-4">
                Side-by-Side Comparison
              </h3>
              <SpecTable products={comparisonProducts} showAll />
            </div>
          ) : null}

          {/* Full comparison table */}
          <SpecTable products={geocellProducts} showAll />

          <p className="mt-5 leading-relaxed">Cell height and weld spacing are separate order details. The source model table does not establish a grade-to-size mapping. Confirm supply configuration against your order.</p>
          <div className="mt-8">
            <h3 className="text-xl font-heading font-semibold text-slate-rock-700 mb-3">Reference nominal panel geometry</h3>
            <p className="text-sm text-slate-rock-600 mb-4">The source model table lists cell heights of 100, 120, 150 and 200 mm. These dimensional references are independent of material grade and do not confirm current availability.</p>
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Reference panel geometry">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-rock-700 text-white"><tr><th scope="col" className="p-3">Weld spacing (mm)</th><th scope="col" className="p-3">Nominal cell dimensions (mm)</th></tr></thead>
                <tbody>{[[330,'245 × 210'],[356,'260 × 224'],[445,'340 × 290'],[600,'430 × 385'],[660,'490 × 420'],[712,'520 × 448']].map(([spacing,cell])=><tr key={spacing} className="border-b border-slate-rock-100"><th scope="row" className="p-3 font-medium">{spacing}</th><td className="p-3 font-data">{cell}</td></tr>)}</tbody>
              </table>
            </div>
            <p className="text-sm mt-3 text-slate-rock-600">Ask for the order-specific drawing, tolerances, perforation details and applicable specification before purchase.</p>
          </div>
          <a href="/products/geocell/specifications" className="mt-5 inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">Geocell specifications, dimensional tolerances and technical submittals</a>
        </section>
        <section id="applications" className="py-12 scroll-mt-32 border-t border-slate-rock-100">
          <h2 className="text-2xl font-heading font-bold mb-4">Road base stabilization, erosion control and slope protection</h2>
          <p className="mb-4">For road subgrades and access roads, provide the subgrade test results, expected traffic loading, available aggregate and proposed pavement section. For slopes and channels, also identify the geometry, runoff, infill and anchorage requirements. The project designer should confirm the final specification; a material grade alone does not establish the pavement or slope design.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4" href="/contact?product=geocell&amp;application=Road+Subgrade">Discuss a road base geocell inquiry</a>
            <a className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4" href="/products/geocell/road-base">Road base and access road procurement guide</a>
            <a className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4" href="/products/geocell/slope-protection">Geocell erosion control and slope protection guide</a>
            <Button variant="text" href="/cases#geocell-applications">See geocell application requirements →</Button>
          </div>
          <a href="/support#project-brief" className="block mt-3 text-eco-forest-800 underline">Prepare a project inquiry</a>
        </section>
        <section id="downloads" className="py-12 scroll-mt-32 border-t border-slate-rock-100">
          <h2 className="text-2xl font-heading font-bold mb-4">Technical documents</h2>
          <p className="mb-5">Review the online reference grades and geometry, then request the current order-specific data sheet, test documentation or installation guidance. Include the grade, specified dimensions and required test methods. Previous Geocell PDFs remain withdrawn while the underlying references are reconciled.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button variant="primary" href="/contact?product=geocell&amp;intent=documents">Request geocell technical documents</Button>
            <a href="/products/geocell/specifications" className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">Technical submittal checklist</a>
          </div>
        </section>
      </div>
    </>
  )
}
