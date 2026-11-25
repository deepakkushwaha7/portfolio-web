import type { Metadata } from 'next'
import { Mail, MessageCircle, Phone } from 'lucide-react'

import BriefBuilder from '@/components/BriefBuilder'
import { Crumbs, JsonLd } from '@/components/Chrome'
import { breadcrumbSchema, buildMetadata } from '@/lib/seo'
import { CONTACT, PERSON, mailtoHref, telHref, whatsappHref } from '@/lib/site'

export const metadata: Metadata = buildMetadata({
  title: 'Contact — Start a Project with Deepak Kushwaha',
  description:
    'Email, call or WhatsApp Deepak Kushwaha about a web app, mobile app, AI agent or AI architecture engagement. The first 30-minute call is free.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          url: 'https://deepakkushwaha.com/contact',
          name: `Contact ${PERSON.name}`,
        }}
      />

      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Contact' }]} />
          <h1 className="h1">
            Tell me what you want to <em>build</em>.
          </h1>
          <p className="lede">
            Reach me directly. The first call is free, takes 30 minutes and ends with a scope outline and a price
            range. {CONTACT.responseTime.replace('Reply', 'I reply')}.
          </p>
          <div className="channels">
            <a className="channel" href={mailtoHref('Project enquiry')}>
              <span className="channel-label">
                <Mail size={14} aria-hidden="true" /> Email
              </span>
              <span className="channel-value">{CONTACT.email}</span>
            </a>
            <a className="channel" href={telHref}>
              <span className="channel-label">
                <Phone size={14} aria-hidden="true" /> Call
              </span>
              <span className="channel-value">{CONTACT.phoneDisplay}</span>
            </a>
            <a
              className="channel"
              href={whatsappHref('Hi Deepak, I found your website and would like to talk about a project.')}
              rel="noopener"
            >
              <span className="channel-label">
                <MessageCircle size={14} aria-hidden="true" /> WhatsApp
              </span>
              <span className="channel-value">Message me directly</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">One-minute brief</span>
            <h2 className="h2">Or put the details together first.</h2>
            <p className="muted">
              Pick what fits, add a few lines, and send it from your own email or WhatsApp. It gives me enough to come
              to the first call with a real answer.
            </p>
            <p className="mono muted">
              {PERSON.city.toUpperCase()}, INDIA · IST (UTC+5:30) · CLIENTS WORLDWIDE
            </p>
          </div>
          <BriefBuilder />
        </div>
      </section>
    </>
  )
}
