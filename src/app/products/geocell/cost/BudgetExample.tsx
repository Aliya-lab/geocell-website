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
    <h2 id="price-sources" className="scroll-mt-24 text-2xl font-heading font-bold text-slate-rock-700">What does geocell cost in the US?</h2>
    <p>US listings checked December 25, 2026 range from about $0.54/ft² at a 20-panel tier to $0.87/ft² for a single narrow panel. These are selected 4-inch material prices before delivery and tax. Confirm coverage, quantity pricing and specification acceptance for your site. No product equivalence to SylvaGeo PCA is implied.</p>
    <ul className="list-disc pl-5 space-y-2">
      <li><a className={link} href="https://www.homedepot.com/p/328148231">Wellco at Home Depot</a> — $128.33 ÷ 165 ft² ≈ $0.78/ft² ($8.37/m²).</li>
      <li><a className={link} href="https://www.agtec.com/agtec-geocell-ground-grid-4-inch-narrow-4-2ft-x-27-4ft-standard-depth-cellular-confinement-gravel-driveway-farm-mud-control-grass-parking-paver">AgTec narrow ground grid</a> — $99.99 ÷ approximately 115 ft² ≈ $0.87/ft² ($9.36/m²). The 20-unit tier is $79.99 each, about $0.70/ft².</li>
      <li><a className={link} href="https://www.agtec.com/agtec-geocell-ground-grid-4-inch-8-4ft-x-27-4ft-standard-depth-cellular-confinement-gravel-driveway-farm-mud-control-grass-parking-road-paver">AgTec AGT-GS100</a> — $164.99 for about 230 ft², or $123.74 each at 20. That batch costs $2,474.80 for about 4,600 ft² before freight.</li>
    </ul>
    <p>At 10,000 ft², 44 wide units cover 10,120 ft² by area. If the 20-unit price holds, allow $5,444.56 plus delivery. Ask for the actual bulk quote and check cuts. This is a second purchasing benchmark for the retail example below.</p>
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
    <p>For US retail, 61 units at 165 ft² cover 10,065 ft² by area. At $128.33 each plus $300 assumed delivery, the total is $8,128.13. A contractor’s local bulk quote may be lower.</p>
    <p>For the import exercise, 42 hypothetical 240 ft² panels supply 10,080 ft². At a fictional $72 each, the goods total $3,024. Add an illustrative $500 for border and clearance costs, $700 inland delivery and either $2,200 separate ocean freight or $400 incremental shared freight. Replace all allowances with current quotes, including actual duties, insurance, handling and packing where applicable.</p>
    <h3 className="text-xl font-semibold text-slate-rock-700">When would the numbers favor geocell?</h3>
    <p>The assumed stone difference frees $6,000. After $1,200 extra work, delivered panels must cost less than $4,800 to beat this baseline. The shared shipment clears that threshold by just $176. A $200 cost increase reverses the outcome. With equal stone quantities, all three panel options add initial cost in this exercise.</p>
    <CostComparison />
    <h2 className="text-2xl font-heading font-bold text-slate-rock-700">How local gravel and trucking change the result</h2>
    <p>These supplier listings were checked December 25, 2026. Grades, units and delivery areas differ. Request a price to the job site for each approved section.</p>
    <div className="grid gap-4 sm:grid-cols-2">
      <article className="border rounded-card p-4">
        <h3 className="font-semibold">Central Texas · limestone flex base</h3>
        <p><a className={link} href="https://centraltexasmaterials.com/materials/crushed-limestone-base">$24 per ton</a> before haul and tax. Within five miles, <a className={link} href="https://centraltexasmaterials.com/service-area">truck rates start at $119 for up to 20 tons and $95 for up to 10 tons</a>.</p>
      </article>
      <article className="border rounded-card p-4">
        <h3 className="font-semibold">Clearwater, Florida · crushed concrete</h3>
        <p><a className={link} href="https://atlas-recycling.com/materials/crushed-concrete">ATLAS lists $16 per ton</a> effective May 2026. Request volume pricing and delivery separately.</p>
      </article>
      <article className="border rounded-card p-4">
        <h3 className="font-semibold">Northern California · recycled road base</h3>
        <p><a className={link} href="https://www.terrabaymaterials.com/product-page/recycle-base-rock">TerraBay lists $48 per cubic yard</a>. Ask for supplier weight per loose yard and truck capacity before converting to tons.</p>
      </article>
      <article className="border rounded-card p-4">
        <h3 className="font-semibold">Central Virginia · recycled 21A</h3>
        <p>The $26 per ton yard price above excludes delivery. Get a haul quote from Troy for the actual route. The $14 per ton allowance belongs only to this exercise.</p>
      </article>
    </div>
    <p><strong>Texas truck example.</strong> At the starting rates, 400 tons take 20 large loads ($2,380). For 250 tons, assume 12 large loads and one small load ($1,523). Hold the hypothetical shared panel order and labor constant. The comparison becomes $11,980 for gravel alone and $13,347 with geocell. The delivered panel break-even falls to $3,257. Confirm truck access, route, minimums and discounts with dispatch.</p>
    <h2 className="text-2xl font-heading font-bold text-slate-rock-700">What do US project documents actually include?</h2>
    <p>The 37.5% tonnage reduction above is a sensitivity test. Neither document below supports applying that percentage to your road.</p>
    <ul className="list-disc pl-5 space-y-2">
      <li><a className={link} href="https://apps.dot.illinois.gov/eplan/desenv/022726/004-62P01/62P01-004.pdf#page=70">Illinois DOT 62P01, February 2026, pp. 66–67</a> specifies filter fabric, staking, CA 3 fill and an upper four inches of CA 3 for a temporary entrance. Include maintenance and removal in that scope.</li>
      <li><a className={link} href="https://www.nrcs.usda.gov/sites/default/files/2025-01/FY25%20FA%20Program%20Scenario%20Booklet%20Jan%202025.pdf#page=152">USDA NRCS Iowa FY2025, scenario 561-2</a> illustrates a 3,900 ft² heavy-use pad with four inches of gravel in cells plus three inches of fines. That works out to about 48.1 yd³ and 36.1 yd³ in place, respectively. Confirm loose volumes and weights with the supplier.</li>
    </ul>
    <p>A <a className={link} href="https://www.codot.gov/content/payestimates/24473_27.pdf#page=8">Colorado DOT payment estimate from January 2026</a> records 931 yd² at $31/yd² for item 216-00070. The contract item covers a cellular confinement system. Keep its $28,861 total separate from panel-only prices.</p>
    <h3 className="text-xl font-semibold text-slate-rock-700">Local stock or direct import?</h3>
    <p>For 50 or 100 m² (about 538 or 1,076 ft²), check a local distributor first. At the 165 ft² retail coverage above, four or seven units cost $513.32 or $898.31 before delivery and tax. These sizes are examples, not order minimums.</p>
    <section id="ocean-freight" aria-labelledby="freight-heading" className="scroll-mt-24 space-y-3">
      <h3 id="freight-heading" className="text-xl font-semibold text-slate-rock-700">Qingdao to US ports · December 2026 freight snapshots</h3>
      <p id="freight-validity" className="bg-eco-forest-50 border-l-4 border-eco-forest-800 p-4 text-slate-rock-700">
        <strong>Historical rates for budgeting only.</strong> Each figure reflects the date shown and carries no price guarantee. Rates can change before booking. Request a fresh written quote for your sailing and confirm its expiry date, available space and surcharges before placing an order.
      </p>
      <table aria-describedby="freight-validity" className="w-full text-sm sm:text-base tabular-nums">
        <caption className="text-left pb-2">MaritimeFare estimates in USD per 40 ft high cube (40HQ). Ocean freight only. Final delivery is extra.</caption>
        <thead className="bg-slate-rock-700 text-white"><tr>
          <th scope="col" className="p-2 text-left">US port</th>
          <th scope="col" className="p-2 text-left">Sample date</th>
          <th scope="col" className="p-2 text-right">USD</th>
        </tr></thead>
        <tbody>{[
          ['Los Angeles', 'los-angeles', '24', '$5,575'],
          ['New York', 'new-york', '25', '$7,150'],
          ['Savannah', 'savannah', '25', '$7,500'],
          ['Houston', 'houston', '17', '$9,455'],
        ].map(([name, slug, day, cost]) => <tr key={slug} className="border-b border-slate-rock-100">
          <th scope="row" className="px-2 text-left"><a className={link + ' inline-flex min-h-[44px] items-center'} href={'https://maritimefare.com/en/container-shipping-cost/qingdao-to-' + slug}>{name}</a></th>
          <td className="p-2"><time dateTime={'2026-12-' + day}>{'Dec ' + day + ', 2026'}</time></td>
          <td className="p-2 text-right">{cost}</td>
        </tr>)}</tbody>
      </table>
      <p>For comparison, <a className={link} href="https://www.5688.cn/en/fcl/yunjia_cnqin_uslsa_whl.html">Awice listed a WHL rate</a> of $5,350 for a 40HQ to Los Angeles for December 1–31, 2026 only. That validity window applies solely to that listing. The $2,200 and $400 amounts in the calculator are fictional allowances.</p>
    </section>
    <p>At the same usable coverage, subtract the imported goods and all non-ocean charges from a local delivered panel quote. The balance is the most you can pay for ocean freight to match local sourcing. For example, at an assumed $0.20/ft² advantage after all other costs, $5,575 of fixed freight takes 27,875 ft² to recover. Recheck the price tier and whether that quantity fits in one shipment. This purchasing comparison is separate from the gravel-only test.</p>
    <p>Ask for the factory minimum for your configuration separately from the economical shipping quantity. Send the ZIP code, area, deadline, required origin and whether you already have cargo shipping from China. Compare the extra cost of adding the panels to that shipment with a separate delivered quote. Check space, weight and timing before combining orders.</p>
  </section>
}
