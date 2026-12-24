import Image from 'next/image'
import { Button } from '@/components/ui/Button'

export function HeroSection() {
  return (
    <section className="min-h-[calc(100svh-4rem)] flex items-center relative overflow-hidden bg-slate-rock-700">
      <Image
        src="/images/hero-bg.webp"
        alt="Geocell slope protection on highway embankment"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-rock-900/95 via-slate-rock-900/80 to-slate-rock-900/60" />
      <div className="w-full max-w-[1200px] mx-auto px-6 py-12 md:py-20 relative z-10">
        <div className="inline-flex items-center gap-2 mb-6">
          <div className="w-8 h-px bg-eco-forest-400" />
          <span className="text-eco-forest-100 text-xs sm:text-sm font-medium tracking-widest uppercase">
            Geosynthetics supplier
          </span>
        </div>
        <h1 className="font-heading font-bold text-white leading-tight" style={{ fontSize: 'clamp(1.875rem, 6vw, 4rem)' }}>
          PCA Geocell &amp;<br />Concrete Blanket
        </h1>
        <p className="text-base sm:text-xl text-white mt-4 max-w-xl leading-relaxed">
          Compare geocell sizes for road and slope projects, or review
          Concrete Blanket (GCCM) for channel lining and erosion control.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 mt-8">
          <Button variant="primary" href="/products/geocell" className="min-h-[48px] text-base">
            PCA geocell specifications
          </Button>
          <a href="/products/concrete-blanket" className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 border-2 border-white rounded-btn text-white font-medium hover:bg-white hover:text-slate-rock-800">
            Concrete Blanket (GCCM)
          </a>
        </div>
        <a href="/contact" className="inline-flex min-h-[44px] items-center mt-3 text-white font-medium underline underline-offset-4 hover:text-eco-forest-100">
          Request a project quote <span aria-hidden="true" className="ml-2">→</span>
        </a>
      </div>
    </section>
  )
}
