import assert from 'node:assert/strict'
import test from 'node:test'
import fs from 'node:fs'
import { cbPage, cbDownloads, cbMechanicalRows, cbBuyerFaq } from '../src/data/concreteBlanket.ts'

test('standard GCCM content retains typical method-specific values and safety scope', () => {
  const text = JSON.stringify(cbPage)
  assert.doesNotMatch(text, /95%|400 m² per day|90%|C40|15-minute rapid-set|CTC and SGS|UV ageing resistance|non-toxic and harmless/i)
  assert.match(text, /wet alkaline material may irritate/)
  assert.match(text, /not a contractual warranty/)
  assert.match(text, /no membrane/)
  assert.deepEqual(cbMechanicalRows.map(r => [r.method, r.value]), [['ASTM D8329', '> 40'], ['ASTM D8058', '> 10 / > 10'], ['ASTM D6768', '> 15 / > 15'], ['ASTM D4885', '> 30 / > 30']])
  assert.match(cbBuyerFaq[0].answer, /Do not assume it provides a waterproof barrier/)
})

test('current documents are request-only and retired public PDF paths redirect to matching cards', () => {
  assert.equal(cbDownloads.length, 11)
  assert.equal(new Set(cbDownloads.map(r => r.id)).size, 11)
  assert.ok(cbDownloads.every(r => !('href' in r)))
  const { redirects } = JSON.parse(fs.readFileSync('vercel.json', 'utf8'))
  const obsolete = redirects.filter(r => r.source.startsWith('/downloads/GCCM_ConcreteBlanket_'))
  assert.equal(obsolete.length, 4)
  for (const r of obsolete) {
    assert.ok(cbDownloads.some(d => r.destination === '/products/concrete-blanket#download-' + d.id))
    assert.equal(r.permanent, false)
    assert.equal(fs.existsSync('public' + r.source), false)
  }
})
