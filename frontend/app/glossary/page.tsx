import type { Metadata } from 'next'
import Link from 'next/link'

import { Crumbs, JsonLd } from '@/components/Chrome'
import { TERMS } from '@/content/glossary'
import { breadcrumbSchema, buildMetadata, definedTermSchema, definedTermSetSchema } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'AI Architecture Glossary — Ontology, Knowledge Graph, GraphRAG, Agentic AI',
  description:
    'Plain definitions of the terms behind production AI: ontology, knowledge graph, taxonomy, GraphRAG, RAG, agentic AI, multi-agent systems, MCP, intent routing, LLMOps and more.',
  path: '/glossary',
  keywords: ['AI glossary', 'what is an ontology', 'what is a knowledge graph', 'what is GraphRAG', 'what is agentic AI', 'what is LLMOps'],
})

export default function GlossaryPage() {
  const sorted = [...TERMS].sort((a, b) => a.term.localeCompare(b.term))

  return (
    <>
      <JsonLd data={definedTermSetSchema(sorted)} />
      {sorted.map((term) => (
        <JsonLd key={term.slug} data={definedTermSchema(term)} />
      ))}
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Glossary', path: '/glossary' }])} />

      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Glossary' }]} />
          <h1 className="h1">
            The vocabulary of production AI, <em>defined</em>.
          </h1>
          <p className="lede">
            {sorted.length} terms I use when designing AI systems, each with a one-sentence definition, why it matters
            and an example.
          </p>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <dl className="rows">
            {sorted.map((term) => (
              <div key={term.slug} className="row" style={{ gridTemplateColumns: '0.7fr 1.8fr' }}>
                <dt className="row-title">
                  <Link href={`/glossary/${term.slug}`}>{term.term}</Link>
                  {term.aka && <span className="row-meta" style={{ display: 'block' }}>{term.aka}</span>}
                </dt>
                <dd>
                  <p>{term.definition}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
