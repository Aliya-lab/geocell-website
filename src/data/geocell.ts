// Reference: Geocell Specification.pdf, p. 1, original A–D columns.
// Panel dimensions depend on the order and are independent of these grade labels.
export interface GeocellProduct {
  id: string
  name: string
  type: string
  yieldStrength: string
  weldStrength: string
  doublePeel: string
}

export const geocellProducts: GeocellProduct[] = [
  ['A', '20', '10', '23'],
  ['B', '22', '14', '28'],
  ['C', '23', '15.5', '31'],
  ['D', '24', '16.5', '33'],
].map(([type, material, single, double]) => ({
  id: 'PCA-' + type,
  name: 'PCA Geocell Type ' + type,
  type,
  yieldStrength: material + ' MPa',
  weldStrength: '≥' + single + ' kN/m',
  doublePeel: '≥' + double + ' kN/m',
}))
