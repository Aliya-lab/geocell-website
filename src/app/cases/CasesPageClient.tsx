import Link from 'next/link'

const applications = [
  ['Slope protection', 'Slope length and gradient, surface runoff, proposed infill and the anchorage detail from the project drawings.'],
  ['Road subgrades', 'Subgrade test results, traffic loading, available aggregate and the proposed pavement section.'],
  ['Channel lining', 'Channel profile, flow conditions, lining requirements and details of any separate waterproofing layer.'],
  ['Mine haul roads', 'Vehicle loads, traffic frequency, ground conditions and the proposed wearing course.'],
  ['Riverbanks', 'Water level changes, erosion conditions, bank geometry and the proposed toe treatment.'],
  ['Retaining walls', 'Wall geometry, backfill specification, drainage and the reinforcement layout prepared by the designer.'],
]

export function CasesPageClient() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 py-16">
      <h1 className="text-4xl font-heading font-bold text-slate-rock-700">Geocell Applications</h1>
      <p className="mt-4 mb-10 max-w-2xl">Use these examples to prepare a project inquiry. They describe typical applications and do not represent completed SylvaGeo projects.</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {applications.map(([title, details]) => (
          <article key={title} className="bg-white p-6 border border-slate-rock-100 rounded-card shadow-card">
            <h2 className="text-xl font-heading font-semibold text-eco-forest-800">{title}</h2>
            <p className="mt-3 leading-relaxed">{details}</p>
          </article>
        ))}
      </div>
      <Link href="/support#project-brief" className="inline-block mt-8 text-eco-forest-800 underline">Prepare a geocell inquiry →</Link>
    </div>
  )
}
