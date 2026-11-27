import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { ContactBand, Crumbs, JsonLd } from '@/components/Chrome'
import { CASE_STUDIES } from '@/content/work'
import { breadcrumbSchema, buildMetadata, profilePageSchema } from '@/lib/seo'
import { HAS_HEADSHOT } from '@/lib/headshot'
import { DESCRIPTOR, MASTER_BIO, PERSON, PROFILES } from '@/lib/site'

export const metadata: Metadata = buildMetadata({
  title: 'Deepak Kushwaha — AI Architect & CTO at Metis Labs B.V. (The Branding Club)',
  absoluteTitle: true,
  description:
    'Deepak Kushwaha is AI Architect & CTO at Metis Labs B.V. (The Branding Club), a Netherlands-based company, with 9+ years in software and 4.5 years building AI systems in production. Based in Bengaluru, working with clients worldwide.',
  path: '/about',
  type: 'profile',
  keywords: ['Deepak Kushwaha', 'Deepak Kushwaha CTO', 'Deepak Kushwaha Metis Labs', 'Deepak Kushwaha AI architect', 'AI architect Bengaluru', 'AI architect India'],
})

const PROFILE_UPDATED = '2026-11-27'

const SKILLS = [
  { group: 'AI architecture', items: ['Agentic & multi-agent systems', 'MCP', 'Knowledge graphs (Neo4j)', 'Taxonomy & ontology design', 'GraphRAG', 'RAG', 'Intent classification', 'SLMs', 'Fine-tuning'] },
  { group: 'Retrieval & data', items: ['pgvector', 'Pinecone', 'Weaviate', 'Hybrid BM25 + dense search', 'LangChain', 'LangGraph', 'LlamaIndex'] },
  { group: 'LLMOps', items: ['LangSmith', 'Helicone', 'Braintrust', 'Evaluation design', 'Token-cost governance', 'LiteLLM gateways', 'GPU serving', 'EU AI Act'] },
  { group: 'AI-native engineering', items: ['Claude Code', 'Subagents & slash commands', 'Headless runs', 'Codex', 'Cursor', 'Linear-driven agent workflows'] },
  { group: 'Platform', items: ['Python', 'Node.js', 'TypeScript', 'PostgreSQL', 'Kafka', 'Microservices', 'AWS', 'Kubernetes', 'Docker', 'CI/CD'] },
  { group: 'Leadership', items: ['Hiring (35+)', '1:1s & performance reviews', 'Career frameworks', 'Roadmap', 'Stakeholder & vendor management'] },
]

export default function AboutPage() {
  return (
    <>
      <JsonLd data={profilePageSchema(PROFILE_UPDATED)} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])} />

      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'About' }]} />
          <div className="about-hero">
            <div>
              <span className="eyebrow">
                {PERSON.title} · {PERSON.city}, India
              </span>
              <h1 className="h1">
                I design AI systems, lead the team that runs them, and still write code <em>every day</em>.
              </h1>
              <p className="lede">
                I’m Deepak Kushwaha, AI Architect & CTO at Metis Labs B.V. (The Branding Club), a Netherlands-based company. Nine-plus years in
                software, four and a half of them building AI systems that run in production.
              </p>
            </div>
            {HAS_HEADSHOT && (
              <Image
                src={PERSON.headshot}
                alt={`${PERSON.name}, ${DESCRIPTOR}`}
                width={520}
                height={520}
                className="headshot"
                priority
              />
            )}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">In short</span>
            <h2 className="h2">What I do.</h2>
            <a href="/Deepak-Kushwaha-Resume.pdf" className="link-arrow" download>
              Download resume (PDF) <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <nav className="profile-links" aria-label="Profiles">
              {PROFILES.map((profile) => (
                <a key={profile.name} href={profile.url} className="link-arrow" rel="me noopener">
                  {profile.name} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </nav>
          </div>
          <div className="prose">
            <p className="entity-statement">{MASTER_BIO}</p>
            <p>
              At Metis Labs I report to the CEO and board and own technology strategy, architecture, security and
              delivery for two live SaaS products: BrandHub, a multi-tenant order management platform, and Koper, an
              AI spend management product. I lead around 20 engineers, QA and DevOps across the Netherlands and India.
            </p>
            <p>
              My work is the architecture underneath useful AI: agentic and multi-agent systems, knowledge graphs and
              ontology-grounded RAG, and LLM platforms whose cost is governed from the first request. I built Metis
              Engine, an agentic delivery pipeline in which 92–95% of agent-built features pass client validation.
            </p>
            <p>
              Before Metis Labs I built an engineering team from zero to 20 at The Branding Club, led teams for US
              enterprise clients at Intellectyx, and was on the founding teams of Turno and Sourcewiz. I have founded
              or joined at the founding stage five ventures, starting with a software consultancy I ran at
              university.
            </p>
            <p>
              Alongside that role I take on a small number of outside projects: fixed-price product builds for
              founders, and AI architecture work for teams that need a senior second opinion.
            </p>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">Career</span>
            <h2 className="h2">Where I have worked.</h2>
          </div>
          <div className="rows">
            {CASE_STUDIES.map((study) => (
              <Link key={study.slug} href={`/work/${study.slug}`} className="row" style={{ gridTemplateColumns: '1.4fr auto' }}>
                <div>
                  <h3 className="h3">{study.company}</h3>
                  <p className="row-meta">{study.role}</p>
                </div>
                <span className="mono muted">{study.dateRange.toUpperCase()}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">Skills</span>
            <h2 className="h2">The toolbox.</h2>
          </div>
          <div className="stack-lg">
            {SKILLS.map((skill) => (
              <div key={skill.group} className="stack">
                <h3 className="h3">{skill.group}</h3>
                <div className="chips">
                  {skill.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">Education & awards</span>
            <h2 className="h2">Recognition.</h2>
          </div>
          <ul className="check-list">
            <li>B.Tech, Computer Science, Visvesvaraya Technological University (VTU), 2019</li>
            <li>Best Performer (Engineering), twice, at Turno</li>
            <li>Super Coder, Spot and Rookie awards at Tally Solutions</li>
            <li>Google India Challenge Scholarship, 2018</li>
          </ul>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <ContactBand title="Looking for an AI architect or a build partner?" />
        </div>
      </section>
    </>
  )
}
