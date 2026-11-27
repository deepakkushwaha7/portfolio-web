import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'

import { Crumbs, Faq, JsonLd } from '@/components/Chrome'
import { MOCK_INTERVIEW_PRICE_INR, formatINR } from '@/content/offers'
import { breadcrumbSchema, buildMetadata, faqSchema } from '@/lib/seo'
import { mailtoHref, whatsappHref } from '@/lib/site'

const price = formatINR(MOCK_INTERVIEW_PRICE_INR)

export const metadata: Metadata = buildMetadata({
  title: `Mock Interview with a CTO — System Design, AI & Leadership (${price})`,
  description: `A 60-minute 1:1 mock interview with Deepak Kushwaha, AI Architect & CTO at Metis Labs B.V. (The Branding Club), covering system design, AI and ML engineering or engineering leadership, with written feedback. ${price} per session.`,
  path: '/mock-interview',
  keywords: ['mock interview', 'system design mock interview', 'AI engineer mock interview', 'engineering manager mock interview India'],
})

const FAQS = [
  {
    q: 'How do I book a session?',
    a: 'Send an email or WhatsApp message with the role you are preparing for and two or three time slots that suit you. You get a confirmation with a calendar invite and payment details.',
  },
  {
    q: 'Which rounds can I practise?',
    a: 'System design, AI and ML system design, engineering leadership and management, and behavioural rounds. Tell me the company and level you are targeting and the session is shaped around it.',
  },
  {
    q: 'What do I get afterwards?',
    a: 'Written feedback within 24 hours: what went well, where you lost points, and a short list of things to practise before the real interview.',
  },
]

const BOOKING_MESSAGE = 'Hi Deepak, I would like to book a mock interview. Role and level: \nPreferred slots: '

export default function MockInterviewPage() {
  return (
    <>
      <JsonLd data={faqSchema(FAQS)} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Mock interview', path: '/mock-interview' }])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Mock interview: system design, AI and engineering leadership',
          description: '60-minute 1:1 mock interview with written feedback.',
          provider: { '@id': 'https://deepakkushwaha.com/#person' },
          areaServed: 'Worldwide',
          offers: {
            '@type': 'Offer',
            price: String(MOCK_INTERVIEW_PRICE_INR),
            priceCurrency: 'INR',
            url: 'https://deepakkushwaha.com/mock-interview',
          },
        }}
      />

      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Mock interview' }]} />
          <span className="eyebrow">60 minutes · 1:1 · written feedback</span>
          <h1 className="h1">
            Practise the interview with someone who <em>runs</em> them.
          </h1>
          <p className="lede">
            I have hired 35+ engineers and interview for system design, AI and leadership roles. One session shows
            you how your answers land on the other side of the table.
          </p>
          <div className="price">
            <span className="price-value">{price}</span>
            <span className="price-alt">per 60-minute session</span>
          </div>
          <div className="btn-row">
            <a href={mailtoHref('Mock interview booking', BOOKING_MESSAGE)} className="btn btn-primary">
              Book by email <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a href={whatsappHref(BOOKING_MESSAGE)} className="btn btn-ghost" rel="noopener">
              Book on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <ol className="steps">
            <li>
              <h2 className="h3">System design</h2>
              <p>Scalable architecture, trade-offs and how to drive the conversation.</p>
            </li>
            <li>
              <h2 className="h3">AI & ML systems</h2>
              <p>RAG, agents, evaluation and cost: the questions AI roles now ask.</p>
            </li>
            <li>
              <h2 className="h3">Leadership</h2>
              <p>Engineering manager and head-of-engineering rounds, from hiring to delivery.</p>
            </li>
            <li>
              <h2 className="h3">Behavioural</h2>
              <p>Clear, specific stories that hold up under follow-up questions.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">Questions</span>
            <h2 className="h2">How it works.</h2>
          </div>
          <Faq items={FAQS} />
        </div>
      </section>
    </>
  )
}
