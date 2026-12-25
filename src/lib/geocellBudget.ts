export const budgetLabels = {
  baseline: 'Gravel alone · US tons',
  confined: 'Gravel with geocell · US tons including infill and cover',
  rate: 'Delivered gravel · USD per US ton for both options',
  panels: 'All panels · USD before freight and fees',
  shipping: 'Panel freight, duties and fees · USD',
  work: 'Extra connections and installation · USD',
}

export type BudgetField = keyof typeof budgetLabels
export type Budget = Record<BudgetField, string>
export const emptyBudget: Budget = { baseline: '', confined: '', rate: '', panels: '', shipping: '', work: '' }
const example = { baseline: '400', confined: '250', rate: '40', work: '1200' }
export const budgetExamples = [
  { id: 'retail', label: 'US retail', values: { ...example, panels: '7828.13', shipping: '300' } },
  { id: 'separate', label: 'Separate import', values: { ...example, panels: '3024', shipping: '3400' } },
  { id: 'shared', label: 'Shared shipment', values: { ...example, panels: '3024', shipping: '1600' } },
]

// Hundredths of a ton or cents. Keep the product of both inputs within safe integer range.
export function budgetValue(field: BudgetField, raw: string) {
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(raw.trim())) return null
  const value = Number(raw.replaceAll(',', ''))
  const positive = field === 'baseline' || field === 'rate'
  const limit = field === 'rate' ? 10000 : 10000000
  if ((positive && !value) || value > limit) return null
  return Math.round(value * 100)
}

export function compareBudget(data: Budget) {
  const baseline = budgetValue('baseline', data.baseline)
  const confined = budgetValue('confined', data.confined)
  const rate = budgetValue('rate', data.rate)
  const panels = budgetValue('panels', data.panels)
  const shipping = budgetValue('shipping', data.shipping)
  const work = budgetValue('work', data.work)
  if (baseline === null || confined === null || rate === null ||
      panels === null || shipping === null || work === null) return null

  const conventional = Math.round(baseline * rate / 100)
  const stoneAndWork = Math.round(confined * rate / 100) + work
  const withGeocell = stoneAndWork + panels + shipping
  return { conventional, withGeocell, difference: withGeocell - conventional,
    panelLimit: conventional - stoneAndWork, shippingLimit: conventional - stoneAndWork - panels }
}
