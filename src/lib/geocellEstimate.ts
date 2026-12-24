// Use integer hundredths for areas and USD cents so exact multiples stay exact.
function hundredths(raw: string) {
  if (!/^\d{1,8}(?:\.\d{1,2})?$/.test(raw)) return null
  const [whole, fraction = ''] = raw.split('.')
  const value = Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
  return value > 0 ? value : null
}

export function estimatePanels(area: string, coverage: string, price = '') {
  const net = hundredths(area)
  const panel = hundredths(coverage)
  const cents = hundredths(price)
  if (!net || !panel || (price && !cents)) return null
  const count = Math.ceil(net / panel)
  const total = cents && count * cents
  if (total !== null && !Number.isSafeInteger(total)) return null
  return { count, area: net / 100, coverage: panel / 100, supplied: count * panel / 100,
    subtotal: total === null ? null : total / 100 }
}

// Recompute from numeric inputs. Never pass a price, free text or customer identity.
export function estimateMessage(fragment: string) {
  const match = /^#takeoff-(ft|m)-([\d.]{1,11})-([\d.]{1,11})$/.exec(fragment)
  if (!match) return ''
  const result = estimatePanels(match[2], match[3])
  if (!result) return ''
  const unit = match[1] === 'ft' ? 'ft²' : 'm²'
  return [
    'PCA Geocell quotation request',
    'Net area: ' + result.area + ' ' + unit,
    'Assumed expanded coverage per panel: ' + result.coverage + ' ' + unit,
    'Preliminary whole panels: ' + result.count + ' (area only)',
    'Please confirm the actual panel configuration, layout allowance and pricing.',
  ].join('\n')
}
