'use client'

import { useState } from 'react'
import { roadBidArea } from '@/lib/geocellEstimate'

export function RoadBidTakeoff() {
  const [input, setInput] = useState('')
  const result = roadBidArea(input)
  const invalid = input !== '' && !result
  return (
    <section id="road-takeoff" className="mt-5 border-t border-slate-rock-100 pt-5 scroll-mt-28">
      <h3 className="text-xl font-heading font-semibold text-slate-rock-700">Request a road geocell quote by the square yard</h3>
      <p className="mt-2 text-sm leading-relaxed">Enter the net area from your bid sheet. One square yard equals 9 ft². Add the ZIP code and deadline on the inquiry form.</p>
      <div className="mt-4 flex flex-wrap items-end gap-4">
        <div className="w-full sm:w-56">
          <label htmlFor="bid-sy" className="block text-sm font-semibold">Net area in square yards (SY)</label>
          <input id="bid-sy" inputMode="decimal" placeholder="e.g. 400" value={input}
            aria-describedby="bid-conversion" aria-invalid={invalid}
            onChange={event => setInput(event.target.value)}
            className="mt-2 w-full min-h-[48px] rounded-btn border border-slate-rock-600 px-3 py-2 text-base" />
        </div>
        <output id="bid-conversion" htmlFor="bid-sy" aria-live="polite" className="min-h-[44px] flex items-center font-medium">
          {result ? result.ft.toLocaleString('en-US') + ' ft² net' : invalid ? 'Enter 0.01 to 99,999,999 SY with up to two decimals.' : 'Enter your own area to convert it.'}
        </output>
      </div>
      <p className="mt-3 text-sm">This covers one layer before cutting or layout allowances. It does not include aggregate, connectors or installation.</p>
      {result && <a id="bid-review" href={'/contact?product=geocell#road-bid-' + result.sy}
        className="mt-4 inline-flex justify-center items-center min-h-[48px] rounded-btn bg-eco-forest-800 px-4 py-3 text-white font-medium">Review my road RFQ →</a>}
    </section>
  )
}
