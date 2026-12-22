import type { GeocellProduct } from '@/data/geocell'

const properties = [
  { key: 'yieldStrength', label: 'Material tensile yield strength', method: 'ASTM D638 / ISO 527' },
  { key: 'weldStrength', label: 'Single-pull weld peel strength', method: 'GB/T 19274 / ISO 13426-1, Method B' },
  { key: 'doublePeel', label: 'Double-pull weld peel strength', method: 'ISO 13426-1, Method C' },
] as const

export function SpecTable({ products, showAll = false }: { products: GeocellProduct[], showAll?: boolean }) {
  const grades = showAll ? products : products.slice(0, 1)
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
      <p className="text-sm mt-3 text-slate-rock-600">Reference values from the original A–D material specification, not batch results or guaranteed performance. The source lists a ±7% annotation for weld and tensile properties; confirm its applicable acceptance criteria, grade and test reports before ordering.</p>
    </div>
  )
}
