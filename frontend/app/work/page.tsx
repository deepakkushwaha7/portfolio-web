import type { Metadata } from 'next'
import Link from 'next/link'

import { ContactBand, Crumbs, JsonLd } from '@/components/Chrome'
import { CASE_STUDIES } from '@/content/work'
import { breadcrumbSchema, buildMetadata, itemListSchema } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Work — Case Studies in AI Systems, SaaS Platforms & Engineering Leadership',
  description:
    'Case studies from Deepak Kushwaha: an agentic delivery pipeline with a 92–95% validation pass rate, a SaaS backend load-tested to 100K operations per second, and products built from zero.',
  path: '/work',
})

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Work', path: '/work' }])} />
      <JsonLd data={itemListSchema('Case studies', CASE_STUDIES.map((study) => ({ name: study.company, path: `/work/${study.slug}` })))} />

      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Work' }]} />
          <h1 className="h1">
            Nine years of things that went to <em>production</em>.
          </h1>
          <p className="lede">
            From enterprise accounting software to an agentic delivery pipeline, with five ventures founded or joined
            at the founding stage along the way.
          </p>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="rows">
            {CASE_STUDIES.map((study) => (
              <Link key={study.slug} href={`/work/${study.slug}`} className="row reveal">
                <div>
                  <h2 className="row-title">{study.company}</h2>
                  <p className="row-meta">
                    {study.role} · {study.dateRange}
                  </p>
                </div>
                <p>{study.tagline}</p>
                <span className="row-metric">{study.metrics[0].value}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <ContactBand title="Want results like these on your product?" />
        </div>
      </section>
    </>
  )
}
