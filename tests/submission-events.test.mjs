// Run with Node 22.18+ or Node 24. No network or live lead submissions.
import assert from 'node:assert/strict'
import test from 'node:test'
import { trackSubmission } from '../src/lib/trackSubmission.ts'

test('submission analytics handles unavailable tags, origin and successful responses', () => {
  const calls = []
  const location = { hostname: 'www.sylvageo.com', search: '?email=test@example.org' }
  const accepted = { ok: true }
  trackSubmission(accepted, 'general') // SSR
  globalThis.window = { location, __sylvaAnalyticsGranted: true, gtag: (...args) => calls.push(args) }
  try {
    trackSubmission({ ok: false }, 'general')
    location.hostname = 'preview.vercel.app'
    trackSubmission(accepted, 'geocell')
    assert.equal(calls.length, 0)
    location.hostname = 'www.sylvageo.com'
    window.__sylvaAnalyticsGranted = false
    trackSubmission(accepted, 'geocell')
    assert.equal(calls.length, 0)
    window.__sylvaAnalyticsGranted = true
    for (const product of ['general', 'concrete_blanket', 'geocell']) {
      trackSubmission(accepted, product)
      assert.deepEqual(calls.pop(), ['event', 'generate_lead', {
        send_to: 'G-PX107W9NQP', form_id: 'project_inquiry', product_line: product,
        page_location: 'https://www.sylvageo.com/contact',
      }])
    }
    trackSubmission(accepted, 'cb_document')
    assert.deepEqual(calls.pop(), ['event', 'request_document', {
      send_to: 'G-PX107W9NQP', form_id: 'cb_technical_documents',
      product_line: 'concrete_blanket', page_location: 'https://www.sylvageo.com/products/concrete-blanket',
    }])
    assert.equal(calls.length, 0)
    delete window.gtag
    trackSubmission(accepted, 'general')
    window.gtag = () => { throw Error('blocked') }
    trackSubmission(accepted, 'general')
  } finally {
    delete globalThis.window
  }
})
