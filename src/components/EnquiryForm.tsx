'use client'

import { ArrowRight, LoaderCircle } from 'lucide-react'
import { FormEvent, useState } from 'react'

const initialValues = {
  email: '',
  groupSize: '',
  interest: 'products',
  message: '',
  name: '',
  phone: '',
  preferredDate: '',
  privacyAccepted: false,
  website: '',
}

export function EnquiryForm({ whatsAppNumber }: { whatsAppNumber: string }) {
  const [values, setValues] = useState(initialValues)
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setState('sending')

    try {
      const response = await fetch('/api/enquire', {
        body: JSON.stringify(values),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
      })

      if (!response.ok) throw new Error('Unable to send enquiry')

      setState('sent')
      setValues(initialValues)
    } catch {
      setState('error')
    }
  }

  const update = (name: keyof typeof initialValues, value: string | boolean) => {
    setValues((current) => ({ ...current, [name]: value }))
  }

  if (state === 'sent') {
    return (
      <div className="enquiry-success" role="status">
        <span className="section-kicker">Enquiry received</span>
        <h3>Thank you. Nyukimali will be in touch.</h3>
        <button className="text-link" onClick={() => setState('idle')} type="button">
          Send another enquiry <ArrowRight size={16} />
        </button>
      </div>
    )
  }

  return (
    <form className="enquiry-form" onSubmit={submit}>
      <div className="form-grid">
        <label>
          Full name <span aria-hidden="true">*</span>
          <input
            autoComplete="name"
            onChange={(event) => update('name', event.target.value)}
            required
            value={values.name}
          />
        </label>
        <label>
          Email address <span aria-hidden="true">*</span>
          <input
            autoComplete="email"
            onChange={(event) => update('email', event.target.value)}
            required
            type="email"
            value={values.email}
          />
        </label>
        <label>
          I’m interested in <span aria-hidden="true">*</span>
          <select onChange={(event) => update('interest', event.target.value)} value={values.interest}>
            <option value="products">Honey products</option>
            <option value="visit">Planning a visit</option>
            <option value="partnership">A partnership</option>
            <option value="general">Something else</option>
          </select>
        </label>
        <label>
          Phone / WhatsApp
          <input
            autoComplete="tel"
            onChange={(event) => update('phone', event.target.value)}
            type="tel"
            value={values.phone}
          />
        </label>
        {values.interest === 'visit' && (
          <>
            <label>
              Preferred date
              <input
                min={new Date().toISOString().split('T')[0]}
                onChange={(event) => update('preferredDate', event.target.value)}
                type="date"
                value={values.preferredDate}
              />
            </label>
            <label>
              Group size
              <input
                min="1"
                onChange={(event) => update('groupSize', event.target.value)}
                type="number"
                value={values.groupSize}
              />
            </label>
          </>
        )}
      </div>

      <label className="message-field">
        Tell us what you have in mind <span aria-hidden="true">*</span>
        <textarea
          onChange={(event) => update('message', event.target.value)}
          required
          rows={4}
          value={values.message}
        />
      </label>
      <label className="consent-line">
        <input
          checked={values.privacyAccepted}
          onChange={(event) => update('privacyAccepted', event.target.checked)}
          required
          type="checkbox"
        />
        <span>I agree that Nyukimali may use these details to respond to this enquiry.</span>
      </label>
      <input
        aria-hidden="true"
        autoComplete="off"
        className="honeypot"
        onChange={(event) => update('website', event.target.value)}
        tabIndex={-1}
        value={values.website}
      />
      <div className="form-actions">
        <button className="button button-dark" disabled={state === 'sending'} type="submit">
          {state === 'sending' ? <LoaderCircle className="spin" size={18} /> : 'Send enquiry'}
          {state !== 'sending' && <ArrowRight size={18} />}
        </button>
        {state === 'error' && (
          <p className="form-error" role="alert">
            The form is temporarily unavailable. Please use WhatsApp instead.
          </p>
        )}
        <a
          className="text-link"
          href={`https://wa.me/${whatsAppNumber}?text=${encodeURIComponent('Hello Nyukimali, I would like to make an enquiry.')}`}
          rel="noreferrer"
          target="_blank"
        >
          Or chat on WhatsApp <ArrowRight size={16} />
        </a>
      </div>
    </form>
  )
}
