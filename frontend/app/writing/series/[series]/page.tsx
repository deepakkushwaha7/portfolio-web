import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Crumbs, JsonLd } from '@/components/Chrome'
import { seriesIsReady, seriesParts } from '@/content/posts'
import { SERIES, getSeries } from '@/content/series'
import { breadcrumbSchema, buildMetadata, seriesSchema } from '@/lib/seo'

type Props = { params: Promise<{ series: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return SERIES.map((series) => ({ series: series.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const series = getSeries((await params).series)
  if (!series) return {}
  return buildMetadata({
    title: `${series.title} — A Series by Deepak Kushwaha`,
    description: series.description,
    path: `/writing/series/${series.slug}`,
    // Not indexed until every part has a title.
    noindex: !seriesIsReady(series.slug),
  })
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

export default async function SeriesPage({ params }: Props) {
  const series = getSeries((await params).series)
  if (!series) notFound()
  const parts = seriesParts(series.slug)
  const path = `/writing/series/${series.slug}`

  return (
    <>
      <JsonLd data={seriesSchema(series.slug)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Writing', path: '/writing' },
          { name: series.title, path },
        ])}
      />

      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Writing', path: '/writing' }, { name: series.title }]} />
          <span className="eyebrow">A series in {parts.length} parts</span>
          <h1 className="h1">{series.title}</h1>
          <p className="lede">{series.description}</p>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <ol className="rows" aria-label={`${series.title}, in reading order`}>
            {parts.map((part) => {
              const meta = `Part ${part.part}`
              const title = part.title || 'Title to be announced'
              return (
                <li key={part.part}>
                  {part.post ? (
                    <Link href={`/writing/${part.post.slug}`} className="row reveal">
                      <div>
                        <p className="row-meta" style={{ marginTop: 0 }}>
                          {meta} · {formatDate(part.post.publishedAt)}
                        </p>
                      </div>
                      <div className="stack" style={{ gap: 8 }}>
                        <h2 className="row-title">{title}</h2>
                        <p>{part.post.description}</p>
                      </div>
                      <span className="mono muted">{part.post.readMinutes} MIN</span>
                    </Link>
                  ) : (
                    <div className="row row-coming" aria-disabled="true">
                      <div>
                        <p className="row-meta" style={{ marginTop: 0 }}>
                          {meta}
                        </p>
                      </div>
                      <div className="stack" style={{ gap: 8 }}>
                        <h2 className="row-title">{title}</h2>
                      </div>
                      <span className="mono muted">COMING</span>
                    </div>
                  )}
                </li>
              )
            })}
          </ol>
        </div>
      </section>
    </>
  )
}
