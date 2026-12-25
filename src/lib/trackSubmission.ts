type Submission = 'geocell' | 'concrete_blanket' | 'general' | 'cb_document'

type AnalyticsWindow = Window & {
  __sylvaAnalyticsGranted?: boolean
  gtag?: (command: 'event', name: string, parameters: Record<string, string>) => void
}

// Keep tracking independent of the form's success UI. Never pass the form body.
export function trackSubmission(response: Pick<Response, 'ok'>, kind: Submission) {
  if (!response.ok || typeof window === 'undefined') return
  try {
    if (window.location.hostname !== 'www.sylvageo.com') return
    const documentRequest = kind === 'cb_document'
    const page = documentRequest ? '/products/concrete-blanket' : '/contact'
    const eventName = documentRequest ? 'request_document' : 'generate_lead'
    const analytics = window as AnalyticsWindow
    if (analytics.__sylvaAnalyticsGranted !== true) return
    analytics.gtag?.('event', eventName, {
      send_to: 'G-PX107W9NQP',
      form_id: documentRequest ? 'cb_technical_documents' : 'project_inquiry',
      product_line: documentRequest ? 'concrete_blanket' : kind,
      page_location: 'https://www.sylvageo.com' + page,
    })
  } catch {
    // A blocked tag must never cause the visitor to resubmit an accepted form.
  }
}

// Intent only. Do not send project inputs, location fragments or quoted prices.
export function trackGeocellReview(mode: 'project' | 'quote') {
  if (typeof window === 'undefined' || window.location.hostname !== 'www.sylvageo.com') return
  const analytics = window as AnalyticsWindow
  if (analytics.__sylvaAnalyticsGranted !== true) return
  try {
    analytics.gtag?.('event', 'geocell_review_inquiry', {
      send_to: 'G-PX107W9NQP', product_line: 'geocell', estimate_mode: mode,
      page_location: 'https://www.sylvageo.com/products/geocell/calculator',
    })
  } catch { /* Navigation must still work. */ }
}

// Distinguish the three RFQ entry points without recording prices or declaring a lead.
export function trackGeocellQuote(intent: 'project-bid' | 'distributor' | 'delivered-cost') {
  if (typeof window === 'undefined' || window.location.hostname !== 'www.sylvageo.com') return
  const analytics = window as AnalyticsWindow
  if (analytics.__sylvaAnalyticsGranted !== true) return
  try {
    analytics.gtag?.('event', 'geocell_quote_start', {
      send_to: 'G-PX107W9NQP', product_line: 'geocell', quote_intent: intent,
      page_location: 'https://www.sylvageo.com/products/geocell' + (intent === 'delivered-cost' ? '/cost' : ''),
    })
  } catch { /* A blocked tag must not interrupt navigation. */ }
}
