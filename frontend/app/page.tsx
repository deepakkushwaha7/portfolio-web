import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

import { ContactBand, Faq, JsonLd } from '@/components/Chrome'
import Journey from '@/components/Journey'
import OfferCard from '@/components/OfferCard'
import { EXPERTISE } from '@/content/expertise'
import { OFFERS, formatUSD } from '@/content/offers'
import { CASE_STUDIES } from '@/content/work'
import { buildMetadata, faqSchema } from '@/lib/seo'
import { PERSON } from '@/lib/site'

const lowestPrice = Math.min(...OFFERS.map((offer) => offer.priceUSD))

export const metadata: Metadata = buildMetadata({
  title: 'Deepak Kushwaha — AI Architect for Agents, Knowledge Graphs & RAG',
  absoluteTitle: true,
  description: `AI Architect & CTO at Metis Labs B.V. (The Branding Club), with 9+ years in software. I design agentic systems, ontology-grounded RAG and knowledge graphs, and build web apps, mobile apps and AI agents from ${formatUSD(lowestPrice)}.`,
  path: '/',
  keywords: [
    'Deepak Kushwaha',
    'AI architect',
    'hire AI architect',
    'AI agent developer',
    'knowledge graph consultant',
    'ontology design',
    'GraphRAG',
    'RAG architect',
    'fractional CTO',
    'affordable web app development',
    'MVP development',
  ],
})

const STATS = [
  { value: '9+ yrs', label: 'building software, 4.5 of them on AI systems in production' },
  { value: '92–95%', label: 'of agent-built features pass client validation' },
  { value: '4–5×', label: 'faster delivery with an agentic pipeline' },
  { value: '~20', label: 'engineers, QA and DevOps led across the Netherlands and India' },
]

const HOME_FAQS = [
  {
    q: 'Who is Deepak Kushwaha?',
    a: 'Deepak Kushwaha is AI Architect & CTO at Metis Labs B.V. (The Branding Club), a Netherlands-based company. He is based in Bengaluru, India, has 9+ years in software and 4.5 years building AI systems in production, and specialises in agentic and multi-agent systems, knowledge graphs and ontology design, production RAG and cost-governed LLM platforms.',
  },
  {
    q: 'What can I hire Deepak for?',
    a: `Two kinds of work. Fixed-price builds: marketing websites, web app MVPs, mobile apps and custom AI agents, starting from ${formatUSD(lowestPrice)}. And senior AI architecture: knowledge graph and ontology sprints, RAG and agent system design, and a monthly AI partner retainer for founders and CTOs.`,
  },
  {
    q: 'How are the prices this low for a senior architect?',
    a: 'Builds run through an agentic delivery pipeline. Agents write and test against a written specification while Deepak reviews the architecture and every merge. At Metis Labs the same approach made delivery four to five times faster, and that speed is passed on in the price.',
  },
  {
    q: 'How do I start a project?',
    a: 'Email, call or send a WhatsApp message. The first 30-minute call is free and ends with a scope outline and a price range. Work begins only after a written scope and a fixed quote are agreed.',
  },
  {
    q: 'Do I own the code?',
    a: 'Yes. The repository, hosting accounts and domain are in your name from the start. There is no lock-in and no ongoing fee unless you choose a retainer.',
  },
]

export default function HomePage() {
  const featured = CASE_STUDIES.filter((study) => study.featured)

  return (
    <>
      <JsonLd data={faqSchema(HOME_FAQS)} />
      <Journey />

      {/* 01 — Signal */}
      <section className="chapter hero" data-stage="0" data-object="right" aria-labelledby="hero-title">
        <div className="wrap">
          <div className="chapter-copy">
            <span className="eyebrow">
              {PERSON.name} · {PERSON.title}
            </span>
            <h1 id="hero-title" className="display">
              AI that <em>knows</em> your business. Products that <em>ship</em>.
            </h1>
            <p className="lede">
              I’m Deepak, AI Architect & CTO at Metis Labs B.V. (The Branding Club), a Netherlands-based company. I design AI agents, knowledge graphs and RAG systems for companies that
              need them to work in production, and I build web and mobile products from {formatUSD(lowestPrice)}.
            </p>
            <div className="btn-row">
              <Link href="/contact" className="btn btn-primary">
                Start a project <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/services" className="btn btn-ghost">
                See services and pricing
              </Link>
              <Link href="/ai-architect" className="btn btn-ghost">
                Hire an AI architect
              </Link>
            </div>
            <p className="hero-meta">
              <span>
                <strong>Bengaluru</strong> → worldwide
              </span>
              <span>
                <strong>Free</strong> 30-minute first call
              </span>
              <span>
                <strong>You own</strong> the code
              </span>
            </p>
          </div>
        </div>
        <a href="#structure" className="scroll-cue">
          Scroll to walk through <ArrowDown size={12} aria-hidden="true" />
        </a>
      </section>

      <section className="wrap" aria-label="Track record">
        <dl className="stats">
          {STATS.map((stat) => (
            <div className="stat" key={stat.value}>
              <dt className="stat-value">{stat.value}</dt>
              <dd className="stat-label">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 02 — Structure */}
      <section
        id="structure"
        className="chapter is-right"
        data-stage="1"
        data-object="left"
        aria-labelledby="structure-title"
      >
        <div className="wrap">
          <div className="chapter-copy reveal">
            <span className="chapter-index">02 — STRUCTURE</span>
            <h2 id="structure-title" className="h1">
              First, your data gets a <em>shape</em>.
            </h2>
            <p className="lede">
              Scattered records become a knowledge graph: an ontology of the things your business deals with and how
              they relate. It is what lets an AI system answer with facts and sources.
            </p>
            <ul className="point-list">
              <li>Taxonomy and ontology designed with the people who run the business</li>
              <li>A knowledge graph linked to vector search for hybrid retrieval</li>
              <li>RAG over live production data, with grounded and cited answers</li>
            </ul>
            <div className="btn-row">
              <Link href="/expertise/knowledge-graphs-ontology" className="link-arrow">
                Knowledge graphs and ontology <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/expertise/rag-systems" className="link-arrow">
                Production RAG <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — Agents */}
      <section className="chapter" data-stage="2" data-object="right" aria-labelledby="agents-title">
        <div className="wrap">
          <div className="chapter-copy reveal">
            <span className="chapter-index">03 — AGENTS</span>
            <h2 id="agents-title" className="h1">
              Then agents do the <em>work</em>.
            </h2>
            <p className="lede">
              With structure underneath, agents can plan, use tools and check their own results. I built Metis Engine,
              a pipeline where agents take a ticket all the way to a validated feature.
            </p>
            <ol className="pipeline" aria-label="Metis Engine pipeline stages">
              <li>Ticket</li>
              <li>Spec</li>
              <li>Agent build</li>
              <li>Generated QA</li>
              <li>Validation</li>
            </ol>
            <ul className="point-list">
              <li>Guardrails and human approval on anything that cannot be undone</li>
              <li>Evaluation suites, so quality is measured before release</li>
              <li>Intent routing and small models that keep the bill predictable</li>
            </ul>
            <div className="btn-row">
              <Link href="/expertise/ai-agents" className="link-arrow">
                AI agents <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/expertise/llmops-cost-governance" className="link-arrow">
                LLMOps and cost <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — Product */}
      <section
        id="services"
        className="section"
        data-stage="3"
        data-object="center"
        data-dim="0.42"
        aria-labelledby="services-title"
      >
        <div className="wrap">
          <div className="section-head split">
            <div className="stack">
              <span className="chapter-index">04 — PRODUCT</span>
              <h2 id="services-title" className="h1">
                And it ships as a <em>product</em>.
              </h2>
              <p className="lede">
                Fixed starting prices, a written scope before any code, and a working preview within days. Pick the
                closest fit and I’ll tell you what yours would cost.
              </p>
            </div>
            <Link href="/services" className="btn btn-ghost">
              Compare all services
            </Link>
          </div>
          <div className="grid grid-3">
            {OFFERS.map((offer) => (
              <OfferCard key={offer.slug} offer={offer} />
            ))}
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="section solid" data-stage="3" data-object="center" data-dim="0.22" aria-labelledby="work-title">
        <div className="wrap">
          <div className="section-head split">
            <div className="stack">
              <span className="eyebrow">Selected work</span>
              <h2 id="work-title" className="h2">
                Systems I have built and run.
              </h2>
            </div>
            <Link href="/work" className="link-arrow">
              All case studies <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="rows">
            {featured.map((study) => (
              <Link key={study.slug} href={`/work/${study.slug}`} className="row reveal">
                <div>
                  <h3 className="row-title">{study.product ?? study.company}</h3>
                  <p className="row-meta">
                    {study.company} · {study.role}
                  </p>
                </div>
                <p>{study.tagline}</p>
                <span className="row-metric">{study.metrics[0].value}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise index */}
      <section className="section solid tight" aria-labelledby="expertise-title">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Expertise</span>
            <h2 id="expertise-title" className="h2">
              What people bring me in for.
            </h2>
          </div>
          <div className="grid grid-3">
            {EXPERTISE.map((item) => (
              <article key={item.slug} className="card is-link reveal">
                <span className="chip">{item.years}</span>
                <h3 className="h3">
                  <Link href={`/expertise/${item.slug}`} className="card-cover">
                    {item.name}
                  </Link>
                </h3>
                <p>{item.lede}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section solid tight" aria-labelledby="process-title">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2 id="process-title" className="h2">
              From first message to launch.
            </h2>
          </div>
          <ol className="steps">
            <li className="reveal">
              <h3 className="h3">Talk</h3>
              <p>A free 30-minute call. You describe the problem, I tell you honestly whether and how I can help.</p>
            </li>
            <li className="reveal">
              <h3 className="h3">Scope</h3>
              <p>A written scope and a fixed price. Nothing starts until you have both in hand.</p>
            </li>
            <li className="reveal">
              <h3 className="h3">Build</h3>
              <p>Working software on a preview link every few days, with the repository in your name.</p>
            </li>
            <li className="reveal">
              <h3 className="h3">Launch</h3>
              <p>Tested, deployed with cost limits, documented and handed over. You own all of it.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="section solid tight" aria-labelledby="faq-title">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">Questions</span>
            <h2 id="faq-title" className="h2">
              Before you get in touch.
            </h2>
          </div>
          <Faq items={HOME_FAQS} />
        </div>
      </section>

      {/* 05 — Contact */}
      <section className="section" data-stage="4" data-object="center" data-dim="0.8" aria-label="Contact">
        <div className="wrap">
          <ContactBand title="Have something to build? Let’s talk." />
        </div>
      </section>
    </>
  )
}
