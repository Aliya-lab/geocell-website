'use client'

import { trackGeocellReview } from '@/lib/trackSubmission'
import { useState } from 'react'
import { estimatePanels } from '@/lib/geocellEstimate'

const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const field = 'block w-full min-h-[48px] mt-2 bg-white rounded-btn border border-slate-rock-300 px-3 py-2 text-base font-normal'

export function PanelCalculator() {
  const [unit, setUnit] = useState('ft')
  const [area, setArea] = useState('')
  const [coverage, setCoverage] = useState('')
  const [price, setPrice] = useState('')
  const symbol = unit === 'ft' ? 'ft²' : 'm²'
  const result = estimatePanels(area, coverage, price)
  function reset() {
    setArea('')
    setCoverage('')
    setPrice('')
  }
  const fields = [
    { id: 'net-area', label: 'Net project area (' + symbol + ')', value: area, set: setArea },
    { id: 'panel-area', label: 'Expanded area per panel (' + symbol + ')', value: coverage, set: setCoverage },
    { id: 'panel-price', label: 'Your price per panel in USD (optional)', value: price, set: setPrice },
  ]
  return (
    <section id="quoted-panel" aria-labelledby="estimate-heading" className="mb-10 scroll-mt-24">
      <h2 id="estimate-heading" className="text-2xl font-heading font-bold text-slate-rock-700">How many panels do I need with a quoted panel size?</h2>
      <p className="mt-3 mb-5 text-slate-rock-600">Use the net surface area and the expanded coverage of one panel from your drawing or quote. Changing units clears the inputs.</p>
      <div className="grid md:grid-cols-2 border border-slate-rock-100 rounded-card overflow-hidden">
        <div className="bg-white p-5 sm:p-6 space-y-4">
          <label className="block font-medium" htmlFor="area-unit">Area units
            <select id="area-unit" value={unit} className={field} onChange={e => { reset(); setUnit(e.target.value) }}>
              <option value="ft">Square feet (ft²)</option>
              <option value="m">Square metres (m²)</option>
            </select>
          </label>
          {fields.map(item => (
            <label className="block font-medium" key={item.id} htmlFor={item.id}>{item.label}
              <input id={item.id} type="text" inputMode="decimal" autoComplete="off" className={field}
                aria-describedby="numeric-help" value={item.value} onChange={e => item.set(e.target.value.trim())} />
            </label>
          ))}
          <p id="numeric-help" className="text-sm text-slate-rock-600">Enter positive numbers with up to 8 digits before the decimal and 2 after it. Omit thousands separators.</p>
          <button type="button" onClick={reset} className="min-h-[44px] font-medium text-eco-forest-800 underline underline-offset-4">Clear inputs</button>
        </div>
        <div className="bg-slate-rock-800 text-white p-5 sm:p-7">
          <h3 className="text-lg font-semibold">Preliminary quantity</h3>
          <div role="status" aria-live="polite" aria-atomic="true" className="mt-4 break-words">
            {result ? (
              <>
                <p className="text-3xl font-bold" id="panel-count">{number.format(result.count)} {result.count === 1 ? 'panel' : 'panels'}</p>
                <p className="mt-3">Expanded coverage: {number.format(result.supplied)} {symbol}</p>
                <p className="mt-2">Coverage above net area: {number.format(result.supplied - result.area)} {symbol}</p>
                {result.subtotal !== null && <p className="mt-4 font-semibold" id="material-total">Panel subtotal: {money.format(result.subtotal)}</p>}
              </>
            ) : <p>{area && coverage ? 'Check the numeric inputs. Use positive values within the limits shown.' : 'Enter both areas to see the whole-panel count.'}</p>}
          </div>
          <p className="mt-5 text-sm leading-relaxed text-slate-rock-100">The count rounds up by area only. Check cuts, curves, joints and other allowances against the layout. Pricing uses your own input and excludes accessories, freight, tax and installation.</p>
          {result && <>
            <a onClick={()=>trackGeocellReview('quote')} id="review-estimate" className="inline-flex items-center mt-6 min-h-[48px] px-4 py-3 bg-white rounded-btn text-eco-forest-900 font-semibold hover:bg-eco-forest-50"
              href={'/contact?product=geocell#takeoff-' + unit + '-' + result.area + '-' + result.coverage}>Review quantities in inquiry →</a>
            <p className="text-sm mt-3 text-slate-rock-100">The link carries the areas into an editable inquiry. Your price stays on this page.</p>
          </>}
        </div>
      </div>
    </section>
  )
}
