'use client'

import { useEffect, useMemo, useState } from 'react'
import { Mail, MessageCircle } from 'lucide-react'

import { OFFERS } from '@/content/offers'
import { mailtoHref, whatsappHref } from '@/lib/site'

const SERVICES = [...OFFERS.map((offer) => ({ value: offer.slug, label: offer.name })), { value: 'unsure', label: 'Not sure yet' }]
const BUDGETS = ['Under $500', '$500 – $2,000', '$2,000 – $5,000', '$5,000+', 'Need guidance']
const TIMELINES = ['As soon as possible', 'Within a month', 'In 1–3 months', 'Just exploring']

/**
 * Turns a few taps into a ready-to-send brief. Nothing is stored or sent to a
 * server: the brief opens in the visitor's own email or WhatsApp, addressed to Deepak.
 */
export default function BriefBuilder() {
  const [service, setService] = useState('unsure')
  const [budget, setBudget] = useState('')
  const [timeline, setTimeline] = useState('')
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [details, setDetails] = useState('')

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('service')
    // One-time read of the URL after hydration; the page itself stays static.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (requested && SERVICES.some((option) => option.value === requested)) setService(requested)
  }, [])

  const serviceLabel = SERVICES.find((option) => option.value === service)?.label ?? 'Not sure yet'

  const brief = useMemo(() => {
    const lines = ['Hi Deepak,', '', "I'd like to talk about a project.", '', `Service: ${serviceLabel}`]
    if (budget) lines.push(`Budget: ${budget}`)
    if (timeline) lines.push(`Timeline: ${timeline}`)
    if (company) lines.push(`Company: ${company}`)
    lines.push('', details ? `What I need:\n${details}` : 'What I need: (a few lines about the project)')
    lines.push('', name ? `Thanks,\n${name}` : 'Thanks')
    return lines.join('\n')
  }, [serviceLabel, budget, timeline, company, details, name])

  const subject = `Project enquiry: ${serviceLabel}${name ? ` — ${name}` : ''}`

  return (
    <form className="brief" onSubmit={(event) => event.preventDefault()}>
      <fieldset className="field">
        <legend>What do you need?</legend>
        <div className="options">
          {SERVICES.map((option) => (
            <label key={option.value} className="option">
              <input
                type="radio"
                name="service"
                value={option.value}
                checked={service === option.value}
                onChange={() => setService(option.value)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="field">
        <legend>Budget</legend>
        <div className="options">
          {BUDGETS.map((option) => (
            <label key={option} className="option">
              <input type="radio" name="budget" value={option} checked={budget === option} onChange={() => setBudget(option)} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="field">
        <legend>Timeline</legend>
        <div className="options">
          {TIMELINES.map((option) => (
            <label key={option} className="option">
              <input
                type="radio"
                name="timeline"
                value={option}
                checked={timeline === option}
                onChange={() => setTimeline(option)}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field-pair">
        <div className="field">
          <label htmlFor="brief-name">Your name</label>
          <input id="brief-name" className="input" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="brief-company">Company (optional)</label>
          <input
            id="brief-company"
            className="input"
            autoComplete="organization"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="brief-details">What are you trying to build or fix?</label>
        <textarea
          id="brief-details"
          className="input"
          placeholder="A few lines is enough. What it should do, who it is for, and anything already built."
          value={details}
          onChange={(event) => setDetails(event.target.value)}
        />
      </div>

      <div className="btn-row">
        <a className="btn btn-primary" href={mailtoHref(subject, brief)}>
          <Mail size={18} aria-hidden="true" /> Send by email
        </a>
        <a className="btn btn-ghost" href={whatsappHref(brief)} rel="noopener">
          <MessageCircle size={18} aria-hidden="true" /> Send on WhatsApp
        </a>
      </div>
      <p className="muted" style={{ fontSize: '0.86rem' }}>
        This opens your own email or WhatsApp with the brief filled in. Nothing is stored on this site.
      </p>
    </form>
  )
}
