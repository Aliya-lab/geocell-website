'use client'

import { trackGeocellReview } from '@/lib/trackSubmission'
import { useState } from 'react'
import { projectEstimate, projectHash, shippingNotes, siteNotes, useNames, type Segment, type Shape } from '@/lib/geocellEstimate'

const empty: Segment = { length: '', width: '', rise: '' }
const field = 'block w-full min-h-[48px] mt-1 rounded-btn border border-slate-rock-300 bg-white p-2 text-base font-normal'
const fmt = new Intl.NumberFormat('en-US', { maximumFractionDigits: 4 })

export function ProjectTakeoff() {
  const [shape,setShape] = useState<Shape>('road')
  const [unit,setUnit] = useState('ft')
  const [parts,setParts] = useState([empty])
  const [site,setSite] = useState(0)
  const [shipping,setShipping] = useState(0)
  const result = projectEstimate(shape,unit,parts)
  const keys: (keyof Segment)[] = shape === 'rise' ? ['length','width','rise'] : shape === 'area' ? ['length'] : ['length','width']
  const labels = { length: shape === 'area' ? 'Net area' : shape === 'rise' ? 'Horizontal run' : shape === 'face' ? 'Slope-face length' : 'Length', width: 'Width', rise: 'Vertical rise' }
  const measure = unit + (shape === 'area' ? '²' : '')
  return <section id="estimate" aria-labelledby="project-heading" className="mb-10 scroll-mt-24">
    <h2 id="project-heading" className="text-2xl font-heading font-bold text-slate-rock-700">Estimate from your drawing</h2>
    <p className="mt-2 mb-5 text-slate-rock-600">Enter dimensions or select Known net area for a bid in square yards. Use one row per section. Exclude overlaps. Changing units or measurement method clears dimensions.</p>
    <div className="grid md:grid-cols-[1.25fr_1fr] border border-slate-rock-100 rounded-card overflow-hidden">
      <div className="min-w-0 p-5 space-y-4 bg-white text-slate-rock-700">
        <label className="block font-medium">Measurement method
          <select id="project-shape" className={field} value={shape} onChange={e=>{setShape(e.target.value as Shape);if(unit==='yd')setUnit('ft');setParts([empty])}}>
            {Object.entries(useNames).map(([v,n])=><option key={v} value={v}>{n}</option>)}
          </select>
        </label>
        <label className="block font-medium">{shape === 'area' ? 'Area units' : 'Drawing units'}
          <select id="drawing-unit" className={field} value={unit} onChange={e=>{setUnit(e.target.value);setParts([empty])}}>
            <option value="ft">{shape === 'area' ? 'Square feet' : 'Feet'}</option>
            {shape === 'area' && <option value="yd">Square yards (SY)</option>}
            <option value="m">{shape === 'area' ? 'Square metres' : 'Metres'}</option>
          </select>
        </label>
        {parts.map((p,i)=><fieldset className="min-w-0 border-t border-slate-rock-100 pt-2" key={i}>
          <legend className="font-semibold pr-2">Section {i+1}</legend>
          <div className="grid sm:grid-cols-2 gap-3">{keys.map(k=><label key={k} className="block min-w-0">{labels[k]} ({measure})
            <input id={'section-'+i+'-'+k} type="text" inputMode="decimal" autoComplete="off" className={field}
              value={p[k]} onChange={e=>setParts(parts.map((row,j)=>i===j?{...row,[k]:e.target.value.trim()}:row))}/>
          </label>)}</div>
          {parts.length>1 && <button type="button" className="min-h-[44px] underline" onClick={()=>setParts(parts.filter((_,j)=>i!==j))}>Remove section {i+1}</button>}
        </fieldset>)}
        <p className="text-sm">Use positive numbers, up to two decimal places. No commas.</p>
        {parts.length<10 && <button className="min-h-[44px] font-semibold underline text-eco-forest-800" type="button" onClick={()=>setParts([...parts,empty])}>+ Add section</button>}
        <label className="block">Site condition (optional)
          <select className={field} value={site} onChange={e=>setSite(Number(e.target.value))}>{siteNotes.map((n,i)=><option key={n} value={i}>{n}</option>)}</select>
        </label>
        <label className="block">Freight plan (optional)
          <select className={field} value={shipping} onChange={e=>setShipping(Number(e.target.value))}>{shippingNotes.map((n,i)=><option key={n} value={i}>{n}</option>)}</select>
        </label>
        <button type="button" className="min-h-[44px] underline" onClick={()=>{setParts([empty]);setSite(0);setShipping(0)}}>Clear project</button>
      </div>
      <div className="min-w-0 bg-slate-rock-800 text-white p-5 sm:p-6 space-y-4">
        <h3 className="font-semibold">Net coverage</h3>
        <div role="status" aria-live="polite" className="space-y-3 break-words">
          {result ? <>
            <p id="project-area" className="font-heading text-3xl font-bold">{fmt.format(result.area)} {unit}²</p>
            <p id="converted-area">{unit === 'yd'
              ? fmt.format(result.area * 9) + ' ft² · ' + fmt.format(result.metric) + ' m²'
              : unit === 'ft' ? fmt.format(result.area / 9) + ' yd² · ' + fmt.format(result.metric) + ' m²'
              : fmt.format(result.area / 0.09290304) + ' ft² · ' + fmt.format(result.area / 0.83612736) + ' yd²'}</p>
            <p className="border-t border-slate-rock-600 pt-4">Illustrative count at 5.20 × 11.20 m per panel</p>
            <p id="reference-count" className="text-xl font-semibold">{fmt.format(result.count)} {result.count===1?'panel':'panels'} by area</p>
            <p className="text-sm">This reference footprint illustrates rounding only. The approved size, cut plan and connections determine the order.</p>
            <p>{result.small?'For this small area, check local stock and delivery first. A shared shipment may change the comparison.':'Compare delivered totals for the same approved specification.'} {shipping===2?'Ask for the incremental freight on your existing shipment.':'Include delivery to your ZIP code.'}</p>
          </> : <p>{parts.some(p=>keys.some(k=>p[k]))?'Check every dimension. Net area must be 0.01–99,999,999 square units.':'Enter dimensions to see total surface area and a sample panel count.'}</p>}
        </div>
        <p className="text-sm text-slate-rock-100">{['Site and freight details inform the quote only.','Include subgrade and drainage information for review.','Include axle loads and trip frequency for review.','Send the surface treatment and edge details.','Include flow paths and outlet details for review.'][site]}</p>
        {result && <a onClick={()=>trackGeocellReview('project')} id="review-project" className="inline-flex items-center min-h-[48px] rounded-btn bg-white text-eco-forest-900 px-4 py-3 font-semibold" href={'/contact?product=geocell'+projectHash(shape,unit,parts,site,shipping)}>Review project in inquiry →</a>}
        <p className="text-sm">Only the dimensions and selected options transfer. Add your destination in the editable inquiry. For irregular drawings, email a dimensioned plan to <a className="underline break-all" href="mailto:info@sylvageo.com">info@sylvageo.com</a>.</p>
      </div>
    </div>
  </section>
}
