import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'

import { ContactBand, Crumbs, JsonLd } from '@/components/Chrome'
import { getExpertise } from '@/content/expertise'
import { GLOSSARY_UPDATED, TERMS, getTerm } from '@/content/glossary'
import { breadcrumbSchema, buildMetadata, definedTermSchema, faqSchema } from '@/lib/seo'
import { PERSON } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return TERMS.map((term) => ({ slug: term.slug }))
}

/** Terms that read naturally with "a" or "an"; the rest are uncountable. */
const COUNTABLE = new Set(['ontology', 'knowledge-graph', 'taxonomy', 'multi-agent-system', 'small-language-model', 'ai-architect'])
const KEEP_CASE = new Set(['ai-architect'])

function question(slug: string, name: string): string {
  if (slug === 'model-context-protocol') return 'What is the Model Context Protocol?'
  const acronymLed = /^[A-Z]{2,}/.test(name) || /[a-z][A-Z]/.test(name)
  const shown = acronymLed || KEEP_CASE.has(slug) ? name : `${name.charAt(0).toLowerCase()}${name.slice(1)}`
  if (!COUNTABLE.has(slug)) return `What is ${shown}?`
  return `What is ${/^[aeiou]/i.test(shown) ? 'an' : 'a'} ${shown}?`
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const term = getTerm(slug)
  if (!term) return {}
  return buildMetadata({
    title: `${question(term.slug, term.term)} Definition and example`,
    description: term.definition,
    path: `/glossary/${term.slug}`,
    keywords: [question(term.slug, term.term).replace('?', '').toLowerCase(), `${term.term} definition`, `${term.term} example`],
  })
}

export default async function TermPage({ params }: Props) {
  const { slug } = await params
  const term = getTerm(slug)
  if (!term) notFound()

  const related = term.related.map(getTerm).filter((item) => item !== undefined)
  const expertise = getExpertise(term.expertise)
  const title = question(term.slug, term.term)

  return (
    <>
      <JsonLd data={definedTermSchema(term)} />
      <JsonLd data={faqSchema([{ q: title, a: `${term.definition} ${term.why}` }])} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Glossary', path: '/glossary' },
          { name: term.term, path: `/glossary/${term.slug}` },
        ])}
      />

      <article>
        <header className="page-hero">
          <div className="wrap">
            <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Glossary', path: '/glossary' }, { name: term.term }]} />
            <span className="eyebrow">Glossary{term.aka ? ` · also called ${term.aka}` : ''}</span>
            <h1 className="h1">{title}</h1>
            <p className="lede" style={{ color: 'var(--text)' }}>
              {term.definition}
            </p>
            <p className="hero-meta">
              <span>
                By{' '}
                <Link href="/about" rel="author">
                  <strong>{PERSON.name}</strong>
                </Link>
              </span>
              <span>
                Updated <time dateTime={GLOSSARY_UPDATED}>25 November 2026</time>
              </span>
            </p>
          </div>
        </header>

        <section className="section tight">
          <div className="wrap two-col">
            <div className="sticky">
              <span className="eyebrow">Related terms</span>
              <div className="chips">
                {related.map((item) => (
                  <Link key={item.slug} href={`/glossary/${item.slug}`} className="chip">
                    {item.term}
                  </Link>
                ))}
              </div>
              {expertise && (
                <Link href={`/expertise/${expertise.slug}`} className="link-arrow">
                  How I work on {expertise.navLabel} <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              )}
            </div>
            <div className="prose">
              <h2>Why it matters</h2>
              <p>{term.why}</p>
              <h2>Example</h2>
              <p>{term.example}</p>
            </div>
          </div>
        </section>
      </article>

      <section className="section tight">
        <div className="wrap">
          <ContactBand title="Applying this to a real system?" subject={`Question about ${term.term}`} />
        </div>
      </section>
    </>
  )
}
