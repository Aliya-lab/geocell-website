export const FORM_ENDPOINT = 'https://formspree.io/f/xwvzwaqj'
export const FORM_LIMITS = { company: 160, name: 120, email: 254, phone: 48, country: 100, message: 3000 } as const
export const FORM_TIMEOUT = 15000
export const FORM_ERROR = "We couldn't send your inquiry. Please try again. If the problem continues, email us at info@sylvageo.com."
export const DOCUMENT_ERROR = "We couldn't send your request. Please try again. If the problem continues, email us at info@sylvageo.com."
export const TIMEOUT_ERROR = "Delivery could not be confirmed. Your details are still here. Please contact info@sylvageo.com before retrying if you are unsure whether it was sent."
export const PREVIEW_ERROR = "This preview does not send real inquiries. Use the live website to contact our team."
export const SPAM_ERROR = "Please review your form or contact info@sylvageo.com directly."
export function validEmail(email: string) {
  return email.trim().length <= FORM_LIMITS.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}
export function tooLong(payload: Record<string,string>) {
  return (Object.keys(FORM_LIMITS) as (keyof typeof FORM_LIMITS)[]).some(key => (payload[key] ?? '').length > FORM_LIMITS[key])
}
export function isLiveForm() {
  return typeof window !== 'undefined' && window.location.hostname === 'www.sylvageo.com'
}
// The browser checks are a usability and preview guard, not server-side abuse prevention.
export async function postInquiry(payload: Record<string,string>) {
  if (!isLiveForm()) throw new Error('preview')
  if (tooLong(payload) || payload._gotcha?.trim()) throw new Error('validation')
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), FORM_TIMEOUT)
  try {
    return await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.fromEntries(Object.entries(payload).map(([key,value]) => [key,value.trim()]))),
      signal: controller.signal,
    })
  } finally { clearTimeout(timeout) }
}
export function submissionError(error: unknown, fallback: string) {
  if (error instanceof Error && error.message === 'preview') return PREVIEW_ERROR
  if (error instanceof Error && error.name === 'AbortError') return TIMEOUT_ERROR
  return fallback
}
