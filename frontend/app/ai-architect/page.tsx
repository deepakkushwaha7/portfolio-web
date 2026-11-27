import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { ContactBand, Crumbs, Faq, JsonLd } from '@/components/Chrome'
import OfferCard from '@/components/OfferCard'
import { EXPERTISE } from '@/content/expertise'
import { formatUSD, getOffer } from '@/content/offers'
import { breadcrumbSchema, buildMetadata, faqSchema, serviceSchema } from '@/lib/seo'
import { ENTITY_STATEMENT, mailtoHref } from '@/lib/site'

const partner = getOffer('ai-partner')
const sprint = getOffer('knowledge-graph-sprint')
const agent = getOffer('ai-agent')
const engagements = [partner, sprint, agent].filter((offer) => offer !== undefined)

const DESCRIPTION =
  'Hire Deepak Kushwaha, AI Architect & CTO at Metis Labs B.V. (The Branding Club), with 4.5 years of AI in production. Agentic systems, knowledge graphs and ontology, RAG, and LLM cost governance. Fractional, by sprint or by project.'

export const metadata: Metadata = buildMetadata({
  title: 'Hire an AI Architect — Fractional, Sprint or Project',
  description: DESCRIPTION,
  path: '/ai-architect',
  keywords: [
    'hire AI architect',
    'AI architect',
    'AI architect for hire',
    'fractional AI architect',
    'freelance AI architect',
    'AI architect consultant',
    'AI architect India',
    'AI architect Bangalore',
    'AI consultant for startups',
  ],
})

const FAQS = [
  {
    q: 'What does an AI architect do?',
    a: 'An AI architect designs how an AI system is built and operated: how the business’s knowledge is structured, how the right facts are retrieved, what agents are allowed to do, how quality is evaluated, and how security and cost are controlled. The role makes the decisions that determine whether a prototype becomes a reliable product.',
  },
  {
    q: 'When should a company hire an AI architect?',
    a: 'Before committing a team and budget to an AI build, when a prototype is not becoming reliable, when answer quality has stopped improving, when model spend is growing without attribution, or when agents are about to take actions in production systems.',
  },
  {
    q: 'How much does it cost to hire an AI architect?',
    a: partner
      ? `Engagements with Deepak Kushwaha start at ${formatUSD(partner.priceUSD)} per month for a fractional retainer of roughly ten hours, ${formatUSD(sprint?.priceUSD ?? 0)} for a two-to-three-week knowledge graph sprint, and ${formatUSD(agent?.priceUSD ?? 0)} for a fixed-scope AI agent build. A written scope and fixed quote come before any work starts.`
      : 'Pricing is quoted per engagement after a free 30-minute call.',
  },
  {
    q: 'Can I hire an AI architect part-time?',
    a: 'Yes. Most companies adding AI to an existing product need architectural judgment at the start and at each major change, not full-time. A fractional AI architect covers that with a weekly session, reviews and asynchronous support.',
  },
  {
    q: 'What is the difference between an AI architect and an ML engineer?',
    a: 'An ML engineer trains, tunes and serves models. An AI architect designs the whole system around the model, including data, retrieval, agents, evaluation, security and cost, and decides how the parts fit together.',
  },
  {
    q: 'Do you work remotely with clients outside India?',
    a: 'Yes. Deepak is based in Bengaluru and works remotely with clients worldwide. He currently leads an engineering organisation split between the Netherlands and India.',
  },
]

const SIGNS = [
  'The demo impressed everyone, and the production version fails in ways nobody can measure.',
  'Answer quality improved for a while and then stopped.',
  'The model bill grows with usage and cannot be attributed to features or customers.',
  'Agents are about to act on real systems without approval steps or an audit trail.',
  'You are about to fund an AI build and want the design checked first.',
]

export default function AiArchitectPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: 'AI architecture consulting',
          description: DESCRIPTION,
          path: '/ai-architect',
          about: ['ai', 'softwareArchitecture', 'knowledgeGraph', 'agent', 'rag'],
        })}
      />
      <JsonLd data={faqSchema(FAQS)} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Hire an AI architect', path: '/ai-architect' }])} />

      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Hire an AI architect' }]} />
          <span className="eyebrow">AI architect for hire · Bengaluru · Remote worldwide</span>
          <h1 className="h1">
            Hire an AI architect who has run it in <em>production</em>.
          </h1>
          <p className="lede">{ENTITY_STATEMENT}</p>
          <div className="btn-row">
            <a href={mailtoHref('AI architect enquiry')} className="btn btn-primary">
              Book a free 30-minute call <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <Link href="/work/metis-labs" className="btn btn-ghost">
              See the proof
            </Link>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <dl className="stats">
            <div className="stat">
              <dt className="stat-value">4.5 yrs</dt>
              <dd className="stat-label">building AI systems in production</dd>
            </div>
            <div className="stat">
              <dt className="stat-value">92–95%</dt>
              <dd className="stat-label">of agent-built features pass client validation</dd>
            </div>
            <div className="stat">
              <dt className="stat-value">70%</dt>
              <dd className="stat-label">less manual content effort with a RAG layer</dd>
            </div>
            <div className="stat">
              <dt className="stat-value">~20</dt>
              <dd className="stat-label">engineers, QA and DevOps led</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">The role</span>
            <h2 className="h2">What an AI architect does.</h2>
          </div>
          <div className="stack-lg">
            <div className="definition">
              <p>
                An AI architect designs how AI systems are built and operated: which models and data they use, how
                retrieval, agents and evaluation fit together, and how quality, security and cost are controlled in
                production.
              </p>
              <Link href="/glossary/ai-architect" className="link-arrow">
                Full definition <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <ol className="numbered">
              {EXPERTISE.map((item) => (
                <li key={item.slug}>
                  <div>
                    <h3 className="h3">
                      <Link href={`/expertise/${item.slug}`}>{item.name}</Link>
                    </h3>
                    <p>{item.lede}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">Timing</span>
            <h2 className="h2">Signs you need one.</h2>
          </div>
          <ul className="point-list" style={{ fontSize: '1.08rem', gap: 18 }}>
            {SIGNS.map((sign) => (
              <li key={sign}>{sign}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Ways to engage</span>
            <h2 className="h2">Fractional, by sprint or by project.</h2>
          </div>
          <div className="grid grid-3">
            {engagements.map((offer) => (
              <OfferCard key={offer.slug} offer={offer} />
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">Questions</span>
            <h2 className="h2">Hiring an AI architect.</h2>
            <Link href="/writing/what-does-an-ai-architect-do" className="link-arrow">
              Guide: what an AI architect does <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <Faq items={FAQS} />
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <ContactBand title="Need an AI architect on your product?" subject="AI architect enquiry" />
        </div>
      </section>
    </>
  )
}
