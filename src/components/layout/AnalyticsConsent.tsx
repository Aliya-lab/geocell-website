'use client'

import { useEffect, useState } from 'react'

const MEASUREMENT_ID = 'G-PX107W9NQP'
const KEY = 'sylvageo-analytics-consent-v1'
const PREFERENCES_EVENT = 'sylvageo:analytics-preferences'
type Choice = 'accepted' | 'rejected'
type AnalyticsWindow = Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  __sylvaAnalyticsGranted?: boolean
  __sylvaAnalyticsInitialized?: boolean
  'ga-disable-G-PX107W9NQP'?: boolean
}
const denied = { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }

function disableAnalytics() {
  const w = window as AnalyticsWindow
  w.__sylvaAnalyticsGranted = false
  w['ga-disable-G-PX107W9NQP'] = true
  if (w.__sylvaAnalyticsInitialized) w.gtag?.('consent', 'update', denied)
  // Remove this site's analytics cookies on withdrawal; don't touch other cookies.
  if (location.hostname === 'www.sylvageo.com') {
    document.cookie.split(';').map(cookie => cookie.split('=')[0].trim())
      .filter(name => /^_ga(?:_[A-Z0-9]+)?$/i.test(name))
      .forEach(name => {
        document.cookie = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax'
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=sylvageo.com; Secure; SameSite=Lax'
      })
  }
}

function enableAnalytics(production: boolean) {
  if (!production || location.hostname !== 'www.sylvageo.com') return
  const w = window as AnalyticsWindow
  w['ga-disable-G-PX107W9NQP'] = false
  w.__sylvaAnalyticsGranted = true
  if (w.__sylvaAnalyticsInitialized) {
    w.gtag?.('consent', 'update', { ...denied, analytics_storage: 'granted' })
    return
  }
  w.dataLayer = w.dataLayer || []
  w.gtag = function(..._args: unknown[]) { w.dataLayer!.push(arguments) }
  w.gtag('consent', 'default', denied)
  w.gtag('consent', 'update', { ...denied, analytics_storage: 'granted' })
  w.gtag('js', new Date())
  w.gtag('config', MEASUREMENT_ID, { allow_google_signals: false, allow_ad_personalization_signals: false })
  w.__sylvaAnalyticsInitialized = true
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID
  document.head.appendChild(script)
}

export function AnalyticsPreferencesButton() {
  return <button type="button" className="text-slate-rock-400 hover:text-slate-rock-200 underline" onClick={() => window.dispatchEvent(new Event(PREFERENCES_EVENT))}>Analytics preferences</button>
}

export function AnalyticsConsent({ production }: { production: boolean }) {
  const [choice, setChoice] = useState<Choice | null>(null)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    let stored: string | null = null
    try { stored = localStorage.getItem(KEY) } catch { /* storage blocked: default off */ }
    if (stored === 'accepted') { setChoice(stored); enableAnalytics(production) }
    else if (stored === 'rejected') { setChoice(stored); disableAnalytics() }
    else { disableAnalytics(); setOpen(true) }
    const show = () => setOpen(true)
    window.addEventListener(PREFERENCES_EVENT, show)
    return () => window.removeEventListener(PREFERENCES_EVENT, show)
  }, [production])
  function decide(value: Choice) {
    try { localStorage.setItem(KEY, value) } catch { /* still honor choice during this page visit */ }
    if (value === 'accepted') enableAnalytics(production)
    else disableAnalytics()
    setChoice(value)
    setOpen(false)
  }
  if (!open) return null
  return (
    <section aria-label="Analytics preferences" className="fixed z-[110] bottom-3 left-3 right-3 sm:left-auto sm:right-5 sm:bottom-5 max-w-[420px] mx-auto border border-slate-rock-200 shadow-card-hover rounded-card bg-white p-4 sm:p-5">
      <h2 className="font-heading font-semibold text-slate-rock-700 text-base">Analytics preferences</h2>
      <p className="text-sm text-slate-rock-600 leading-relaxed mt-2">We use optional analytics to understand website use. You can reject analytics and still browse products, request documents and send inquiries. <a href="/privacy" className="underline text-eco-forest-800">Privacy Policy</a>.</p>
      {choice && <p className="mt-2 text-xs text-slate-rock-600">Current selection: {choice === 'accepted' ? 'Analytics accepted' : 'Analytics rejected'}</p>}
      <div className="flex flex-wrap gap-2 mt-3">
        <button type="button" onClick={() => decide('rejected')} className="flex-1 min-h-[44px] border border-eco-forest-800 text-eco-forest-800 rounded-btn px-3 text-sm font-medium focus:ring-2 focus:ring-eco-forest">Reject analytics</button>
        <button type="button" onClick={() => decide('accepted')} className="flex-1 min-h-[44px] border border-eco-forest-800 text-eco-forest-800 rounded-btn px-3 text-sm font-medium focus:ring-2 focus:ring-eco-forest">Accept analytics</button>
      </div>
    </section>
  )
}
