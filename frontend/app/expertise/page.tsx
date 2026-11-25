import type { Metadata } from 'next'
import Link from 'next/link'

import { ContactBand, Crumbs, JsonLd } from '@/components/Chrome'
import { EXPERTISE } from '@/content/expertise'
import { breadcrumbSchema, buildMetadata, itemListSchema } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Expertise — AI Agents, Knowledge Graphs, Ontology, RAG & LLMOps',
  description:
    'The AI work Deepak Kushwaha is hired for: agentic and multi-agent systems, knowledge graphs and ontology design, production RAG, LLMOps and cost governance, and AI-native engineering.',
  path: '/expertise',
  keywords: ['AI architect', 'AI agents expert', 'knowledge graph consultant', 'ontology design', 'RAG architect', 'LLMOps consultant'],
})

const TIMELINE = [
  { area: 'Artificial intelligence & ML systems', years: '4.5 yrs', detail: 'agents, retrieval, evaluation, inference cost' },
  { area: 'RAG in production', years: '3 yrs', detail: 'hybrid retrieval, grounding, citations, evals' },
  { area: 'Taxonomy, ontology & knowledge graphs', years: '2 yrs', detail: 'ontology-grounded RAG, GraphRAG, semantic modelling' },
  { area: 'Intent classification, independent of LLM', years: '2 yrs', detail: 'embedding and small-classifier routing before LLM calls' },
  { area: 'Small language models', years: '2 yrs', detail: 'open-weight models on own GPUs, per-workload selection' },
  { area: 'Agentic & multi-agent systems', years: '2+ yrs', detail: 'planning, tool use, guardrails, human-in-the-loop, evals' },
]

export default function ExpertiseIndex() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Expertise', path: '/expertise' }])} />
      <JsonLd data={itemListSchema('Areas of expertise', EXPERTISE.map((item) => ({ name: item.name, path: `/expertise/${item.slug}` })))} />

      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Expertise' }]} />
          <h1 className="h1">
            The hard parts of AI, done in <em>production</em>.
          </h1>
          <p className="lede">
            Agents, knowledge graphs, retrieval and the cost of running them. These are the areas I am brought in for,
            each with the systems I have built and the numbers they produced.
          </p>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="grid grid-2">
            {EXPERTISE.map((item) => (
              <article key={item.slug} className="card is-link reveal">
                <span className="chip accent">{item.years}</span>
                <h2 className="h3" style={{ fontSize: '1.5rem' }}>
                  <Link href={`/expertise/${item.slug}`} className="card-cover">
                    {item.name}
                  </Link>
                </h2>
                <p>{item.lede}</p>
                <div className="chips">
                  {item.stack.slice(0, 5).map((tool) => (
                    <span key={tool} className="chip">
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">Experience by area</span>
            <h2 className="h2">Years in each discipline.</h2>
          </div>
          <div className="rows">
            {TIMELINE.map((row) => (
              <div key={row.area} className="row" style={{ gridTemplateColumns: '1.4fr auto' }}>
                <div>
                  <h3 className="h3">{row.area}</h3>
                  <p className="row-meta">{row.detail}</p>
                </div>
                <span className="row-metric">{row.years}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <ContactBand title="Need this expertise on your product?" subject="AI architecture enquiry" />
        </div>
      </section>
    </>
  )
}
