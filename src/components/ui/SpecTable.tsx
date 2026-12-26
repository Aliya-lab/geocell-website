import type { GeocellProduct } from '@/data/geocell'

const properties = [
  { key: 'yieldStrength', label: 'Material tensile yield strength', method: 'ASTM D638 / ISO 527' },
  { key: 'weldStrength', label: 'Single-pull weld peel strength', method: 'GB/T 19274 / ISO 13426-1, Method B' },
  { key: 'doublePull', label: 'Double-pull junction reference', method: 'The source lists ISO 13426-1 Method C without an edition. ISO 13426-1:2019 distinguishes peeling (B) from splitting (C1 and C2). The double-pull values are unverified for C1 or C2.' },
] as const

export function SpecTable({ products, showAll = false, byGrade = false }: { products: GeocellProduct[], showAll?: boolean, byGrade?: boolean }) {
  const grades = showAll ? products : products.slice(0, 1)
  if (byGrade) {
    const columns = [
      { key: 'yieldStrength', label: 'Tensile yield', unit: 'MPa' },
      { key: 'weldStrength', label: 'Single-pull peel', unit: 'kN/m' },
      { key: 'doublePull', label: 'Double-pull ref.', unit: 'kN/m' },
    ] as const
    return (
      <div>
        <div role="region" aria-label="PCA grade comparison" tabIndex={0} className="overflow-x-auto border border-slate-rock-100 rounded-card">
          <table className="w-full table-fixed text-xs sm:text-sm text-left">
            <thead className="bg-slate-rock-700 text-white">
              <tr>
                <th scope="col" className="w-[18%] px-2 py-3 sm:px-4">Grade</th>
                {columns.map(col => <th key={col.key} scope="col" className="px-1 py-3 sm:px-4 [overflow-wrap:anywhere]">{col.label}<span className="block font-normal text-slate-rock-200">({col.unit})</span></th>)}
              </tr>
            </thead>
            <tbody>
              {grades.map(p => <tr key={p.id} className="border-b border-slate-rock-100 last:border-b-0 even:bg-pearl-grey">
                <th scope="row" className="px-2 py-3 sm:px-4 font-semibold">Type {p.type}</th>
                {columns.map(col => <td key={col.key} className="px-2 py-3 sm:px-4 font-data whitespace-nowrap">{p[col.key].replace(' ' + col.unit, '')}</td>)}
              </tr>)}
            </tbody>
          </table>
        </div>
        <dl className="mt-4 grid gap-2 sm:grid-cols-3 text-xs text-slate-rock-600">
          {properties.map(row => <div key={row.key}><dt className="font-semibold">{row.label}</dt><dd className="mt-1">{row.method}</dd></div>)}
        </dl>
        <p className="text-sm mt-3 text-slate-rock-600">Reference values from the original A–D material specification, not batch results or guaranteed performance. The source lists a ±7% annotation for weld and tensile properties. Confirm its applicable acceptance criteria, grade and test reports before ordering.</p>
      </div>
    )
  }
  return (
    <div className="min-w-0">
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="PCA grade comparison">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-rock-700 text-white">
            <tr>
              <th className="p-3" scope="col">Property and method</th>
              {grades.map(p => <th key={p.id} className="p-3 whitespace-nowrap" scope="col">Type {p.type}</th>)}
            </tr>
          </thead>
          <tbody>
            {properties.map(row => (
              <tr key={row.key} className="border-b border-slate-rock-100">
                <th className="p-3 font-medium" scope="row">{row.label}<span className="block text-xs text-slate-rock-600 mt-1">{row.method}</span></th>
                {grades.map(p => <td key={p.id} className="p-3 font-data whitespace-nowrap">{p[row.key]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm mt-3 text-slate-rock-600">Reference values from the original A–D material specification, not batch results or guaranteed performance. The source lists a ±7% annotation for weld and tensile properties. Confirm its applicable acceptance criteria, grade and test reports before ordering.</p>
    </div>
  )
}
