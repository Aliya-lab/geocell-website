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
  { label: 'Documents', href: '#downloads' },
]

function SubNav({ activeSection }: { activeSection: string }) {
  return (
    <div className="sticky top-16 z-40 bg-white border-b border-slate-rock-100 shadow-sm">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex overflow-x-auto gap-6 py-3 no-scrollbar">
          {subNavLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium whitespace-nowrap pb-1 border-b-2 transition-colors duration-150 ${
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
      <div className="bg-slate-rock-700 py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <h1 className="text-4xl font-heading font-bold text-white text-center">
            PCA Geocell Products
          </h1>
          <p className="text-slate-rock-200 text-center mt-3 max-w-xl mx-auto">
            Compare PCA material grades and confirm panel dimensions for your project.
          </p>
        </div>
      </div>

      <SubNav activeSection={activeSection} />

      <div className="max-w-[1200px] mx-auto px-6 pb-20">
        {/* Overview Section */}
        <section id="overview" className="py-16 scroll-mt-32">
          <h2 className="text-2xl font-heading font-bold text-slate-rock-700 mb-8">
            Product Overview
          </h2>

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
                    alt={`PCA Geocell Type ${product.type}`}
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

          <p className="mt-5 leading-relaxed">Cell height and weld spacing are separate order details. Send the panel dimensions, perforation requirements and applicable project specification so we can check the configuration.</p>
        </section>
        <section id="applications" className="py-12 scroll-mt-32 border-t border-slate-rock-100">
          <h2 className="text-2xl font-heading font-bold mb-4">Applications</h2>
          <p className="mb-4">For slopes, roads and channels, the project designer should review site conditions, loading, infill and anchorage before specifying a grade.</p>
          <Button variant="text" href="/cases">See application requirements →</Button>
        </section>
        <section id="downloads" className="py-12 scroll-mt-32 border-t border-slate-rock-100">
          <h2 className="text-2xl font-heading font-bold mb-4">Technical documents</h2>
          <p className="mb-5">Request a current data sheet or installation guide for your project. Include the grade and any required test methods.</p>
          <Button variant="primary" href="/contact">Request documents</Button>
        </section>
      </div>
    </>
  )
}
