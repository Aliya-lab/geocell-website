'use client'

import { trackGeocellQuote } from '@/lib/trackSubmission'
import { useState } from 'react'
import { budgetExamples, budgetLabels, budgetValue, compareBudget, emptyBudget, type BudgetField } from '@/lib/geocellBudget'

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const usd = (cents: number) => currency.format(cents / 100)
const fields = Object.keys(budgetLabels) as BudgetField[]

export function CostComparison() {
  const [budget, setBudget] = useState(emptyBudget)
  const result = compareBudget(budget)
  const selected = budgetExamples.find(item => fields.every(key => item.values[key] === budget[key]))

  return <section id="compare-costs" aria-labelledby="budget-title" className="scroll-mt-24 rounded-card bg-pearl-grey border border-slate-rock-100 p-4 sm:p-6 space-y-4">
    <h2 id="budget-title" className="text-2xl font-heading font-bold text-slate-rock-700">Geocell vs. gravel cost calculator</h2>
    <p>Compare the same road area and duty using two designer-reviewed gravel quantities and one delivered stone rate. If gravel use stays the same, enter the same tons twice.</p>
    <p className="text-sm">Try a hypothetical example from the table or enter your own amounts. The examples are for budgeting only. Replace every assumption before relying on a result.</p>
    <div className="flex flex-wrap gap-2">
      {budgetExamples.map(item => <button type="button" key={item.id} id={'budget-' + item.id}
        aria-pressed={selected === item} onClick={() => setBudget(item.values)}
        className={'rounded-btn border border-eco-forest-800 px-3 min-h-[46px] text-sm font-semibold ' + (selected === item ? 'bg-eco-forest-800 text-white' : 'bg-white text-eco-forest-800')}>
        {item.label}
      </button>)}
      <button type="button" id="budget-reset" onClick={() => setBudget(emptyBudget)} className="px-3 min-h-[46px] underline">Clear</button>
    </div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {fields.map(key => {
        const invalid = budget[key] !== '' && budgetValue(key, budget[key]) === null
        const minimum = key === 'baseline' || key === 'rate' ? '0.01' : '0'
        return <div key={key} className="min-w-0 flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-rock-700 flex-1" htmlFor={'budget-' + key}>{budgetLabels[key]}</label>
          <input id={'budget-' + key} inputMode="decimal" autoComplete="off" maxLength={18} value={budget[key]}
            aria-invalid={invalid} aria-describedby={invalid ? 'error-' + key : undefined}
            className="w-full rounded-btn border border-slate-rock-300 bg-white p-3 min-h-[48px] text-base tabular-nums"
            onChange={e => setBudget({ ...budget, [key]: e.target.value })} />
          {invalid && <span id={'error-' + key} className="text-sm text-red-800">Enter {minimum} to {key === 'rate' ? '10,000' : '10,000,000'} with up to two decimal places.</span>}
        </div>
      })}
    </div>
    <p className="text-sm">For shared freight, enter only the extra shipping cost plus applicable fees. Count each charge once. Exclude common work, sales tax and maintenance from both options.</p>
    <div aria-live="polite" aria-atomic="true" className="bg-slate-rock-700 rounded-card text-white p-4 sm:p-5">
      {result ? <div id="budget-result" className="space-y-3 tabular-nums break-words">
        <p className="text-sm">{selected ? 'Hypothetical example · ' + selected.label : 'Estimate from current inputs'} · USD</p>
        <p className="text-xl font-bold">{result.difference === 0 ? 'Both options cost the same' :
          'Geocell plus gravel costs ' + usd(Math.abs(result.difference)) + (result.difference > 0 ? ' more' : ' less')}</p>
        <dl className="grid gap-3 sm:grid-cols-2">
          <div><dt>Gravel alone</dt><dd className="font-semibold">{usd(result.conventional)}</dd></div>
          <div><dt>Geocell plus gravel and extra work</dt><dd className="font-semibold">{usd(result.withGeocell)}</dd></div>
        </dl>
        <p>{result.panelLimit > 0 ? 'To beat gravel alone, delivered panels must cost less than ' + usd(result.panelLimit) + '.' :
          'Even free panels with free delivery would not reduce this subtotal.'}</p>
        {result.panelLimit > 0 && <p>{result.shippingLimit >= 0
          ? 'At this panel price, freight and fees break even at ' + usd(result.shippingLimit) + '.'
          : 'The panel price alone exceeds the break-even amount.'}</p>}
      </div> : <p>Complete all six fields to see both subtotals and the break-even point. Enter 0 for any extra costs that do not apply.</p>}
    </div>
    <a href="/contact?product=geocell&amp;intent=delivered-cost" onClick={() => trackGeocellQuote('delivered-cost')} className="inline-flex items-center min-h-[48px] text-eco-forest-800 font-semibold underline underline-offset-4">Request a delivered panel quote →</a>
    <p className="text-sm">Your cost inputs stay on this page. The inquiry opens with an editable request and no prices.</p>
  </section>
}
