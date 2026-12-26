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

// Reference panel from the 24-row dimensional schedule, 712 mm weld spacing,
// 100 mm height. The footprint is for quantity illustration only.
export const referenceArea = 58.24
export type Shape = 'road' | 'face' | 'rise' | 'area'
export type Segment = { length: string; width: string; rise: string }
export const useNames = { road: 'Road or access lane', face: 'Measured slope face', rise: 'Slope by horizontal run and rise', area: 'Known net area' }
export const siteNotes = ['Conditions to confirm', 'Soft or wet ground', 'Heavy vehicle traffic', 'Surface erosion', 'Seasonal runoff']
export const shippingNotes = ['Shipping to confirm', 'Separate shipment', 'Can consolidate with other imports', 'Local supply comparison']

export function projectEstimate(shape: Shape, unit: string, parts: Segment[]) {
  if (!Object.hasOwn(useNames, shape) || !parts.length || parts.length > 10) return null
  if (unit !== 'ft' && unit !== 'm' && !(unit === 'yd' && shape === 'area')) return null
  let area = 0
  for (const part of parts) {
    const a = hundredths(part.length)
    const b = shape === 'area' ? 100 : hundredths(part.width)
    const c = shape === 'rise' ? hundredths(part.rise) : 0
    if (!a || !b || c === null) return null
    area += Math.hypot(a,c) * b / 10000
  }
  if (area < 0.01 || area > 99999999) return null
  const metric = unit === 'm' ? area : (unit === 'yd' ? area * 9 : area) * 0.09290304
  const ratio = metric / referenceArea
  const count = Math.ceil(ratio - Number.EPSILON * 8 * ratio)
  return { area, metric, count, small: metric <= 100 + 1e-10 }
}

export function projectHash(shape: Shape, unit: string, parts: Segment[], site: number, shipping: number) {
  const segments = parts.map(p => [p.length, ...(shape === 'area' ? [] : [p.width]), ...(shape === 'rise' ? [p.rise] : [])].join('x'))
  return ['#measure',shape,unit,site,shipping,...segments].join('-')
}

// Keep the plan unit and exact hundredths. Accept grouped US thousands only.
export function roadBidArea(raw: string) {
  const input = raw.trim()
  if (!/^(?:\d{1,8}|\d{1,2},\d{3},\d{3}|\d{1,3},\d{3})(?:\.\d{1,2})?$/.test(input)) return null
  const units = hundredths(input.replaceAll(',', ''))
  if (!units || units > 9999999900) return null
  return { sy: units / 100, ft: (units * 9) / 100 }
}

export function projectInquiry(hash: string) {
  if (hash.length > 410) return null
  if (hash.startsWith('#road-bid-')) {
    const result = roadBidArea(hash.slice('#road-bid-'.length))
    if (!result) return null
    return {
      application: 'Road Subgrade',
      message: [
        'PCA Geocell for an access road',
        'Net area: ' + result.sy + ' SY (' + result.ft + ' ft²), one layer before cuts.',
        'Please show expanded panel dimensions, coverage and layout allowance. Itemize panels, connectors, anchors and freight separately.',
        'Drawing revision, polymer and origin requirements: ',
        'Delivery ZIP, bid deadline and required date: ',
      ].join('\n'),
    }
  }
  const [tag,kind,unit,s,h,...data] = hash.split('-')
  if (tag !== '#measure' || !Object.hasOwn(useNames,kind) || !/^[0-4]$/.test(s) || !/^[0-3]$/.test(h)) return null
  const shape = kind as Shape
  const arity = shape === 'area' ? 1 : shape === 'rise' ? 3 : 2
  if (data.some(line => line.split('x').length !== arity)) return null
  const parts = data.map(line => {
    const [length,width,rise] = line.split('x')
    return { length,width,rise }
  })
  const result = projectEstimate(shape,unit,parts)
  if (!result) return null
  return {
    application: shape === 'road' ? 'Road Subgrade' : shape === 'area' ? '' : 'Slope Protection',
    message: [
      'PCA Geocell pricing — ' + useNames[shape],
      (shape === 'rise' ? 'Run × width × rise' : shape === 'area' ? 'Areas' : 'Length × width') +
        ' (' + unit + (shape === 'area' ? '²' : '') + '): ' + data.join(', '),
      'Net area: ' + Number(result.area.toFixed(4)) + ' ' + unit + '²',
      siteNotes[Number(s)] + '. ' + shippingNotes[Number(h)] + '.',
      'Please check the layout, panel size, order minimum and delivered cost.',
      'Destination ZIP or port and required date: '
    ].join('\n')
  }
}
