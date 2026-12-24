'use client'

import { useEffect, useRef, useState } from 'react'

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
  return <button type="button" className="text-slate-rock-400 hover:text-slate-rock-200 underline" onClick={(event) => window.dispatchEvent(new CustomEvent(PREFERENCES_EVENT, { detail: event.currentTarget }))}>Analytics preferences</button>
}

export function AnalyticsConsent({ production }: { production: boolean }) {
  const [choice, setChoice] = useState<Choice | null>(null)
  const [open, setOpen] = useState(true)
  const panel = useRef<HTMLElement>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  useEffect(() => {
    let stored: string | null = null
    try { stored = localStorage.getItem(KEY) } catch { /* storage blocked: default off */ }
    if (stored === 'accepted') { setOpen(false); setChoice(stored); enableAnalytics(production) }
    else if (stored === 'rejected') { setOpen(false); setChoice(stored); disableAnalytics() }
    else { disableAnalytics(); setOpen(true) }
    const show = (event: Event) => {
      opener.current = (event as CustomEvent<HTMLButtonElement>).detail
      setOpen(true)
      requestAnimationFrame(() => {
        panel.current?.focus({ preventScroll: true })
        panel.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
      })
    }
    window.addEventListener(PREFERENCES_EVENT, show)
    return () => window.removeEventListener(PREFERENCES_EVENT, show)
  }, [production])
  function decide(value: Choice) {
    try { localStorage.setItem(KEY, value) } catch { /* still honor choice during this page visit */ }
    if (value === 'accepted') enableAnalytics(production)
    else disableAnalytics()
    setChoice(value)
    setOpen(false)
    const button = opener.current
    opener.current = null
    if (button) requestAnimationFrame(() => {
      button.focus({ preventScroll: true })
      button.scrollIntoView({ block: 'center', behavior: 'instant' })
    })
  }
  if (!open) return null
  return (
    <section ref={panel} tabIndex={-1} aria-label="Analytics preferences" className="border-b border-slate-rock-100 bg-white">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-2 flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div className="text-sm text-slate-rock-700">
          <p>Optional analytics help us improve this site. <a href="/privacy" className="underline text-eco-forest-800">Privacy Policy</a></p>
          {choice && <p>Current selection: {choice === 'accepted' ? 'Analytics accepted' : 'Analytics rejected'}</p>}
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => decide('rejected')} className="flex-1 md:flex-none min-h-[44px] border border-eco-forest-800 text-eco-forest-800 rounded-btn px-2 sm:px-4 text-sm font-medium">Reject analytics</button>
          <button type="button" onClick={() => decide('accepted')} className="flex-1 md:flex-none min-h-[44px] border border-eco-forest-800 text-eco-forest-800 rounded-btn px-2 sm:px-4 text-sm font-medium">Accept analytics</button>
        </div>
      </div>
    </section>
  )
}
