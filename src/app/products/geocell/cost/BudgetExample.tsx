import { CostComparison } from './CostComparison'

const rows = [
  ['Aggregate only', '$16,000', '—', '—', '$16,000', '$1.60'],
  ['US retail panels', '$10,000', '$8,128.13', '$1,200', '$19,328.13', '$1.93'],
  ['Separate import', '$10,000', '$6,424', '$1,200', '$17,624', '$1.76'],
  ['Consolidated import', '$10,000', '$4,624', '$1,200', '$15,824', '$1.58'],
]

export function BudgetExample() {
  const link = 'font-semibold text-eco-forest-800 underline underline-offset-4'
  return <section className="mb-8 text-slate-rock-600 space-y-5">
    <h2 className="text-2xl font-heading font-bold text-slate-rock-700">What does geocell cost in the US?</h2>
    <p>Two US 4-inch retail listings reviewed on December 25, 2026 worked out to about $0.78 and $0.87 per ft² for panels alone. Check the current price, ZIP code, coverage and project requirements before comparing. These are separate retail products, with no implied equivalence to SylvaGeo PCA.</p>
    <ul className="list-disc pl-5 space-y-2">
      <li><a className={link} href="https://www.homedepot.com/p/328148231">Wellco at Home Depot</a> — $128.33 ÷ 165 ft² ≈ $0.78/ft² ($8.37/m²).</li>
      <li><a className={link} href="https://www.agtec.com/agtec-geocell-ground-grid-4-inch-narrow-4-2ft-x-27-4ft-standard-depth-cellular-confinement-gravel-driveway-farm-mud-control-grass-parking-paver">AgTec narrow ground grid</a> — $99.99 ÷ approximately 115 ft² ≈ $0.87/ft² ($9.36/m²).</li>
    </ul>
    <h2 className="text-2xl font-heading font-bold text-slate-rock-700">Virginia budget exercise · 10,000 ft²</h2>
    <p className="bg-eco-forest-50 p-4 border-l-4 border-eco-forest-800"><strong>Hypothetical comparison only.</strong> No SylvaGeo offer, completed project, standard freight rate or recommended section is represented. Compare only options approved for the same duty. Adding geocell does not automatically reduce aggregate demand.</p>
    <p>For a private access road, take <a className={link} href="https://www.vanderlinderecycling.com/gravel">a Virginia recycler’s 21A listing</a> of $26 per ton, reviewed on the same date. This material is not VDOT certified. Assume $14 per US ton for haulage. At $40 delivered, hypothetical takeoffs of 400 tons for the conventional option and 250 tons including infill and cover for each confined option cost $16,000 and $10,000 respectively.</p>
    <div className="overflow-x-auto rounded-card border border-slate-rock-100" tabIndex={0} role="region" aria-label="Road budget by purchasing route">
      <table className="min-w-[650px] w-full text-sm text-right tabular-nums">
        <caption className="p-3 text-left font-semibold">Illustrative incremental scope · USD, before sales tax</caption>
        <thead className="bg-slate-rock-700 text-white"><tr>{['Option','Stone delivered','Panels delivered','Extra work¹','Subtotal','Per ft²'].map((v,i)=><th scope="col" key={v} className={'p-3 '+(!i?'text-left':'')}>{v}</th>)}</tr></thead>
        <tbody>{rows.map(([label,...values])=><tr key={label} className="border-b border-slate-rock-100"><th className="p-3 text-left" scope="row">{label}</th>{values.map((v,i)=><td className="p-3" key={i}>{v}</td>)}</tr>)}</tbody>
      </table>
    </div>
    <p className="text-sm">¹ Assume $400 for connections and $800 for additional placement. Shared site work, tax, maintenance and any differences in excavation, disposal, aggregate placement or downtime are excluded. Reprice these separately for a full installed comparison.</p>
    <h3 className="text-xl font-semibold text-slate-rock-700">How the panel totals were built</h3>
    <p>US retail: 61 units at 165 ft² cover 10,065 ft² by area. At $128.33 each plus $300 assumed delivery, the total is $8,128.13. A contractor’s local bulk quote may be lower.</p>
    <p>Import exercise: 42 hypothetical 240 ft² panels supply 10,080 ft². At a fictional $72 each, the goods total $3,024. Add an illustrative $500 for border and clearance costs, $700 inland delivery and either $2,200 separate ocean freight or $400 incremental shared freight. Replace all allowances with current quotes, including actual duties, insurance, handling and packing where applicable.</p>
    <h3 className="text-xl font-semibold text-slate-rock-700">When would the numbers favor geocell?</h3>
    <p>The assumed stone difference frees $6,000. After $1,200 extra work, delivered panels must cost less than $4,800 to beat this baseline. The shared shipment clears that threshold by just $176. A $200 cost increase reverses the outcome. With equal stone quantities, all three panel options add initial cost in this exercise.</p>
    <CostComparison />
    <h3 className="text-xl font-semibold text-slate-rock-700">Local stock or direct import?</h3>
    <p>For 50 or 100 m² (about 538 or 1,076 ft²), check a local distributor first. At the 165 ft² retail coverage above, four or seven units cost $513.32 or $898.31 before delivery and tax. These sizes are examples, not order minimums.</p>
    <p>Ask for the factory minimum for your configuration separately from the economical shipping quantity. Send the ZIP code, area, deadline, required origin and whether you already have cargo shipping from China. Compare the extra cost of adding the panels to that shipment with a separate delivered quote. Check space, weight and timing before combining orders.</p>
  </section>
}
