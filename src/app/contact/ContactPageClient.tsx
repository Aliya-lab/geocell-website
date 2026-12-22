'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { trackSubmission } from '@/lib/trackSubmission'
import { FORM_ENDPOINT, FORM_LIMITS, FORM_ERROR, PREVIEW_ERROR, SPAM_ERROR, validEmail, tooLong, isLiveForm, postInquiry, submissionError } from '@/lib/postInquiry'

const projectTypes = ['PCA Geocell', 'Concrete Blanket (GCCM)', 'Other', 'Not sure yet']
const applications = [
  'Slope Protection',
  'Road Subgrade',
  'Channel Lining',
  'Retaining Wall',
  'Mining Application',
  'Other',
]

interface FormState {
  company: string
  name: string
  email: string
  phone: string
  projectType: string
  application: string
  message: string
}

interface FormErrors {
  company?: string
  name?: string
  email?: string
  phone?: string
  projectType?: string
}

export function ContactPageClient({ live = false }: { live?: boolean }) {
  const honeypot = useRef<HTMLInputElement>(null)
  const pending = useRef(false)
  const [form, setForm] = useState<FormState>({
    company: '',
    name: '',
    email: '',
    phone: '',
    projectType: '', application: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const product = params.get('product')
    if (product === 'geocell') {
      const application = params.get('application') ?? ''
      const load = params.get('load') ?? ''
      const soil = params.get('soil') ?? ''
      const validBrief = applications.includes(application) &&
        ['Light', 'Medium', 'Heavy', 'Unknown'].includes(load) &&
        ['Firm', 'Medium', 'Soft', 'Unknown'].includes(soil)
      setForm(prev => ({
        ...prev,
        projectType: 'PCA Geocell',
        ...(validBrief ? {
          application,
          message: prev.message || ['PCA geocell project inquiry', 'Application: ' + application, 'Expected load: ' + load, 'Soil: ' + soil].join('\n'),
        } : {}),
      }))
      return
    }
    if (product === 'concrete-blanket') setForm(prev => ({ ...prev, projectType: 'Concrete Blanket (GCCM)' }))
  }, [])

  const validate = (): FormErrors => {
    const e: FormErrors = {}
    if (!form.company.trim()) e.company = 'Company name is required'
    if (!form.name.trim()) e.name = 'Your name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!validEmail(form.email)) e.email = 'Please enter a valid email'
    if (!projectTypes.includes(form.projectType)) e.projectType = 'Please select a product or choose “Not sure yet”'
    return e
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (pending.current || submitted) return
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      const first = document.getElementById(Object.keys(errs)[0])
      first?.focus()
      return
    }
    if (tooLong({ ...form })) { setSubmitError("Please shorten the form details before sending."); return }
    if (honeypot.current?.value.trim()) { setSubmitError(SPAM_ERROR); return }
    if (!live || !isLiveForm()) { setSubmitError(PREVIEW_ERROR); return }
    setErrors({})
    setSubmitError(null)
    pending.current = true
    setSubmitting(true)
    try {
      const res = await postInquiry({ ...form, _gotcha: honeypot.current?.value ?? '' })
      if (res.ok) {
        setSubmitted(true)
        trackSubmission(res, form.projectType === 'Concrete Blanket (GCCM)'
          ? 'concrete_blanket' : form.projectType === 'PCA Geocell' ? 'geocell' : 'general')
      } else {
        setSubmitError(res.status === 429 ? 'Too many requests. Please contact info@sylvageo.com or try again later.' : FORM_ERROR)
      }
    } catch (error) {
      setSubmitError(submissionError(error, FORM_ERROR))
    } finally {
      pending.current = false
      setSubmitting(false)
    }
  }

  const update = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <>
      {/* Banner */}
      <div className="bg-slate-rock-700 py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h1 className="text-4xl font-heading font-bold text-white">Request a quote</h1>
          <p className="text-slate-rock-200 mt-3 max-w-xl mx-auto">
            Ask about pricing, product specifications or project requirements.
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div role="status" className="bg-eco-forest-50 border border-eco-forest-100 rounded-card p-8 text-center">
                <svg className="w-12 h-12 text-eco-forest-800 mx-auto mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h2 className="font-heading font-bold text-xl text-eco-forest-800 mb-2">Message Sent</h2>
                <p className="text-eco-forest-700 text-sm">
                  Thank you for your inquiry. We will reply by email.
                </p>
                <Button
                  variant="secondary"
                  className="mt-6"
                  onClick={() => { setSubmitted(false); setForm({ company: '', name: '', email: '', phone: '', projectType: '', application: '', message: '' }) }}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form action={live ? FORM_ENDPOINT : undefined} method="POST" onSubmit={handleSubmit} noValidate className="space-y-5">
                <input type="hidden" name="_next" value="https://www.sylvageo.com/contact" />
                <div className="hidden" aria-hidden="true"><input ref={honeypot} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" /></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field id="company" label="Company Name *" error={errors.company}>
                    <input
                      type="text"
                      name="company"
                      id="company"
                      maxLength={FORM_LIMITS.company}
                      autoComplete="organization"
                      required
                      aria-invalid={!!errors.company}
                      aria-describedby={errors.company ? 'company-error' : undefined}
                      value={form.company}
                      onChange={update('company')}
                      placeholder="Your company name"
                      className={`w-full border rounded-btn px-4 py-3 text-base focus:outline-none focus:ring-2 transition-colors ${
                        errors.company
                          ? 'border-red-400 focus:ring-red-300 focus:border-red-400'
                          : 'border-slate-rock-200 focus:ring-eco-forest focus:border-eco-forest'
                      }`}
                    />
                  </Field>
                  <Field id="name" label="Your Name *" error={errors.name}>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      maxLength={FORM_LIMITS.name}
                      autoComplete="name"
                      required
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      value={form.name}
                      onChange={update('name')}
                      placeholder="Full name"
                      className={`w-full border rounded-btn px-4 py-3 text-base focus:outline-none focus:ring-2 transition-colors ${
                        errors.name
                          ? 'border-red-400 focus:ring-red-300 focus:border-red-400'
                          : 'border-slate-rock-200 focus:ring-eco-forest focus:border-eco-forest'
                      }`}
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field id="email" label="Email *" error={errors.email}>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      maxLength={FORM_LIMITS.email}
                      autoComplete="email"
                      required
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      value={form.email}
                      onChange={update('email')}
                      placeholder="engineering@company.com"
                      className={`w-full border rounded-btn px-4 py-3 text-base focus:outline-none focus:ring-2 transition-colors ${
                        errors.email
                          ? 'border-red-400 focus:ring-red-300 focus:border-red-400'
                          : 'border-slate-rock-200 focus:ring-eco-forest focus:border-eco-forest'
                      }`}
                    />
                  </Field>
                  <Field id="phone" label="Phone" error={errors.phone}>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      maxLength={FORM_LIMITS.phone}
                      autoComplete="tel"
                      value={form.phone}
                      onChange={update('phone')}
                      placeholder="Include country code"
                      className="w-full border border-slate-rock-200 rounded-btn px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-eco-forest focus:border-eco-forest transition-colors"
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field id="projectType" label="Product *" error={errors.projectType}>
                    <select
                      name="projectType"
                      id="projectType"
                      required
                      aria-invalid={!!errors.projectType}
                      aria-describedby={errors.projectType ? 'projectType-error' : undefined}
                      value={form.projectType}
                      onChange={update('projectType')}
                      className={`w-full border rounded-btn px-4 py-3 text-base focus:outline-none focus:ring-2 bg-white ${
                        errors.projectType
                          ? 'border-red-400 focus:ring-red-300'
                          : 'border-slate-rock-200 focus:ring-eco-forest'
                      }`}
                    >
                      <option value="">Select product</option>
                      {projectTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </Field>
                  <Field id="application" label="Application (optional)">
                    <select
                      name="application"
                      id="application"
                      value={form.application}
                      onChange={update('application')}
                      className="w-full border border-slate-rock-200 rounded-btn px-4 py-3 text-base bg-white focus:outline-none focus:ring-2 focus:ring-eco-forest"
                    >
                      <option value="">Select application</option>
                      {applications.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </Field>
                </div>

                <Field id="message" label="Message">
                  <textarea
                    name="message"
                    id="message"
                    maxLength={FORM_LIMITS.message}
                    value={form.message}
                    onChange={update('message')}
                    rows={5}
                    placeholder="If known, include the size or thickness, estimated quantity, destination and required date."
                    className="w-full border border-slate-rock-200 rounded-btn px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-eco-forest focus:border-eco-forest transition-colors resize-y"
                  />
                </Field>

                {submitError && (
                  <p role="alert" className="text-red-600 text-sm">
                    {submitError}
                  </p>
                )}

                <Button type="submit" variant="primary" fullWidth className="min-h-[48px]" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Submit Inquiry'}
                </Button>
                <p className="text-xs text-slate-rock-600">We use your details to respond to your inquiry. See our <a href="/privacy" className="underline">Privacy Policy</a>. Analytics consent is not required to contact us.</p>
              </form>
            )}
          </div>

          {/* Contact Info Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-slate-rock-50 rounded-card shadow-card p-6">
              <h3 className="font-heading font-semibold text-slate-rock-700 mb-5">
                Contact Information
              </h3>
              <div className="space-y-4">
                {[
                  {
                    icon: (
                      <svg className="w-5 h-5 text-eco-forest-800" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    ),
                    label: 'Country',
                    value: 'China',
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5 text-eco-forest-800" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    ),
                    label: 'Phone',
                    href: 'tel:+16692284383',
                    value: '+1 6692284383',
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5 text-eco-forest-800" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    ),
                    label: 'Email',
                    href: 'mailto:info@sylvageo.com',
                    value: 'info@sylvageo.com',
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5 text-eco-forest-800" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.327 0-4.542-.681-6.435-1.966l-.246-.166-3.044 1.02 1.02-3.044-.166-.246A9.956 9.956 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                      </svg>
                    ),
                    label: 'WhatsApp',
                    value: '+1 6692284383',
                    href: 'https://wa.me/16692284383',
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <div className="mt-0.5 flex-shrink-0">{item.icon}</div>
                    <div>
                      <div className="text-xs text-slate-rock-400">{item.label}</div>
                      {item.href ? (
                        <a href={item.href} target={item.label === 'WhatsApp' ? '_blank' : undefined} rel="noopener noreferrer" className="text-sm text-eco-forest-800 hover:text-eco-forest-900 transition-colors">{item.value}</a>
                      ) : (
                        <div className="text-sm text-slate-rock-700">{item.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-l-4 border-eco-forest-800 pl-5">
              <h2 className="font-heading font-semibold text-slate-rock-700">What to include</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-rock-600">
                Share what you know about the application, estimated area, delivery location and timing.
                You can email drawings or a specification separately.
              </p>
              <a href="/products" className="inline-flex min-h-[44px] items-center text-sm text-eco-forest-800 underline underline-offset-4">
                Review both product ranges
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-sm font-medium text-slate-rock-700 mb-1.5">{label}</label>
      {children}
      {error && (
        <p id={id + '-error'} role="alert" className="text-red-700 text-sm mt-1">{error}</p>
      )}
    </div>
  )
}
