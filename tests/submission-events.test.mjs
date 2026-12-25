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

import {trackGeocellReview} from '../src/lib/trackSubmission.ts'
test('calculator review respects consent and carries no project inputs or lead event',()=>{
  const calls=[]
  globalThis.window={location:{hostname:'www.sylvageo.com',hash:'#measure-road-ft-0-1-80x10'},gtag:(...args)=>calls.push(args)}
  try {
    trackGeocellReview('project')
    assert.equal(calls.length,0)
    window.__sylvaAnalyticsGranted=true
    trackGeocellReview('project')
    assert.equal(calls[0][1],'geocell_review_inquiry')
    assert.doesNotMatch(JSON.stringify(calls),/80x10|generate_lead/)
  } finally {delete globalThis.window}
})

import { trackGeocellQuote } from '../src/lib/trackSubmission.ts'
test('RFQ starts are opt-in and omit entered costs, contact data and conversion events', () => {
  const calls = []
  globalThis.window = {location:{hostname:'preview.vercel.app',search:'?price=4624'},gtag:(...args)=>calls.push(args)}
  try {
    window.__sylvaAnalyticsGranted=true
    trackGeocellQuote('project-bid')
    window.location.hostname='www.sylvageo.com'
    window.__sylvaAnalyticsGranted=false
    trackGeocellQuote('distributor')
    assert.equal(calls.length,0)
    window.__sylvaAnalyticsGranted=true
    for (const intent of ['project-bid','distributor','delivered-cost']) {
      trackGeocellQuote(intent)
      const [[command,name,data]]=calls.splice(0)
      assert.equal(command,'event')
      assert.equal(name,'geocell_quote_start')
      assert.equal(data.quote_intent,intent)
      assert.doesNotMatch(JSON.stringify(data),/4624|price|generate_lead/)
    }
    window.gtag=()=>{throw Error('blocked')}
    trackGeocellQuote('delivered-cost')
  } finally { delete globalThis.window }
})
