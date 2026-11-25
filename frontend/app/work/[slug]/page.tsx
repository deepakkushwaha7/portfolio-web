import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'

import { ContactBand, Crumbs, JsonLd } from '@/components/Chrome'
import { CASE_STUDIES, getCaseStudy } from '@/content/work'
import { breadcrumbSchema, buildMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) return {}
  return buildMetadata({
    title: `${study.company} — ${study.role}`,
    description: study.tagline,
    path: `/work/${study.slug}`,
  })
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) notFound()

  const index = CASE_STUDIES.findIndex((item) => item.slug === study.slug)
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length]

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
          { name: study.company, path: `/work/${study.slug}` },
        ])}
      />

      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Work', path: '/work' }, { name: study.company }]} />
          <span className="eyebrow">
            {study.category} · {study.dateRange}
          </span>
          <h1 className="h1">{study.company}</h1>
          <p className="lede">{study.tagline}</p>
          <div className="chips">
            <span className="chip accent">{study.role}</span>
            {study.companyUrl && (
              <a href={study.companyUrl} className="chip" rel="noopener">
                Visit site ↗
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap stack-lg">
          <dl className="stats" style={{ gridTemplateColumns: `repeat(${study.metrics.length}, 1fr)` }}>
            {study.metrics.map((metric) => (
              <div className="stat" key={metric.label}>
                <dt className="stat-value">{metric.value}</dt>
                <dd className="stat-label">{metric.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">Overview</span>
            <h2 className="h2">The role.</h2>
            <div className="chips">
              {study.stack.map((tool) => (
                <span key={tool} className="chip">
                  {tool}
                </span>
              ))}
            </div>
          </div>
          <div className="stack-lg">
            <p className="lede">{study.overview}</p>
            <div className="stack">
              <h2 className="h3">What I did</h2>
              <ul className="check-list">
                {study.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
            <Link href={`/work/${next.slug}`} className="link-arrow">
              Next: {next.company} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <ContactBand title="Have a similar problem? Let’s talk." />
        </div>
      </section>
    </>
  )
}
