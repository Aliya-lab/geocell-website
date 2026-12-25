import { SourceNote } from '@/components/sections/SourceNote'
import Link from 'next/link'
import { GeocellFieldGallery } from '@/components/sections/GeocellField'

const geocellApplications = [
  ['Road subgrades', 'Subgrade test results, traffic loading, available aggregate and the proposed pavement section.', 'Road Subgrade'],
  ['Slope protection', 'Slope length and gradient, surface runoff, proposed infill and the anchorage detail from the project drawings.', 'Slope Protection'],
  ['Channel lining', 'Channel profile, flow conditions, lining requirements and details of any separate waterproofing layer.', 'Channel Lining'],
  ['Mine haul roads', 'Vehicle loads, traffic frequency, ground conditions and the proposed wearing course.', 'Mining Application'],
  ['Riverbanks', 'Water level changes, erosion conditions, bank geometry and the proposed toe treatment.', 'Other'],
  ['Retaining walls', 'Wall geometry, backfill specification, drainage and the reinforcement layout prepared by the designer.', 'Retaining Wall'],
]

const blanketApplications = [
  ['Channel and ditch lining', 'Share the channel profile, lining area, flow and erosion conditions, substrate, access constraints and required lining performance. Identify any separate waterproofing requirement.', 'Channel Lining'],
  ['Slope and bank protection', 'Share the slope length and gradient, estimated coverage, ground condition and fixing requirements from the project designer. The slope must already be geotechnically stable.', 'Slope Protection'],
]

function ApplicationCards({ items, product }: { items: string[][]; product: 'geocell' | 'concrete-blanket' }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map(([title, details, application]) => (
        <article key={title} className="bg-white p-6 border border-slate-rock-100 rounded-card shadow-card flex flex-col">
          <h3 className="text-xl font-heading font-semibold text-eco-forest-800">{title}</h3>
          <p className="mt-3 leading-relaxed flex-1">{details}</p>
          <Link href={'/contact?' + new URLSearchParams({ product, application }).toString()} className="inline-flex min-h-[44px] items-center text-sm font-medium text-eco-forest-800 underline underline-offset-4 mt-3">
            Discuss {title.toLowerCase()}
          </Link>
        </article>
      ))}
    </div>
  )
}

export function CasesPageClient() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 py-12 md:py-16">
      <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-rock-700">Geocell and Concrete Blanket Applications</h1>
      <p className="mt-4 mb-8 max-w-3xl">Use these anonymous field photos to identify panel layouts and measurements for your inquiry. The photos do not verify a project location, completion date, customer, supplier or performance result.</p>
      <nav aria-label="Application groups" className="flex flex-wrap gap-x-6 gap-y-2 mb-10 text-eco-forest-800 font-medium">
        <a href="#geocell-applications" className="inline-flex min-h-[44px] items-center underline underline-offset-4">PCA Geocell applications</a>
        <a href="#gccm-applications" className="inline-flex min-h-[44px] items-center underline underline-offset-4">Concrete Blanket (GCCM) applications</a>
      </nav>

      <section id="geocell-applications" className="scroll-mt-24" aria-labelledby="geocell-applications-heading">
        <h2 id="geocell-applications-heading" className="text-2xl font-heading font-bold text-slate-rock-700">PCA Geocell — ground stabilization and erosion control</h2>
        <p className="max-w-3xl mt-3 mb-3 text-slate-rock-600">For a material inquiry, review the reference grades and panel geometry separately. The designer determines the final specification, infill and anchorage.</p>
        <div className="flex flex-wrap gap-x-6 mb-5">
          <Link href="/products/geocell" className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">PCA geocell specifications for road and slope projects</Link>
          <Link href="/products/geocell/road-base" className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">Road base and access road geocell procurement guide</Link>
          <Link href="/products/geocell/slope-protection" className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">Geocell erosion control and slope protection guide</Link>
          <Link href="/products/geocell/specifications" className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">Geocell technical specifications and submittals</Link>
          <Link href="/support#project-brief" className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">Prepare a geocell project brief</Link>
        </div>
        <GeocellFieldGallery />
        <SourceNote
          path="/cases"
          title="What the field photos show"
          summary="The photos show visible features such as layered faces and the edges of channel linings. Use a drawing to establish dimensions, quantities and design requirements."
          source="SylvaGeo application archive. The photographs are anonymous and do not establish who supplied the materials or how they performed."
          href="/cases#geocell-field"
          label="View photos and measurement notes"
        />
        <h3 className="mb-5 font-heading text-2xl font-bold text-slate-rock-700">What to include in a geocell inquiry</h3>
        <ApplicationCards items={geocellApplications} product="geocell" />
      </section>

      <section id="gccm-applications" className="mt-14 pt-12 border-t border-slate-rock-100 scroll-mt-24" aria-labelledby="gccm-applications-heading">
        <h2 id="gccm-applications-heading" className="text-2xl font-heading font-bold text-slate-rock-700">Concrete Blanket (GCCM) — civil drainage and surface protection</h2>
        <p className="max-w-3xl mt-3 mb-3 text-slate-rock-600">Review the standard uncoated 6, 10 and 15 mm range for channel, ditch, slope and bank protection. The standard product has no membrane; any impermeability requirement must be specified separately. The designer confirms suitability and fixing.</p>
        <div className="flex flex-wrap gap-x-6 mb-5">
          <Link href="/products/concrete-blanket" className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">GCCM sizes and specifications for channel lining</Link>
          <Link href="/products/concrete-blanket/channel-lining" className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">GCCM channel and ditch lining procurement guide</Link>
          <Link href="/products/concrete-blanket#download-installation-guide" className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">Request the installation guide</Link>
        </div>
        <ApplicationCards items={blanketApplications} product="concrete-blanket" />
      </section>
    </div>
  )
}
