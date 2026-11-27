import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { Crumbs, JsonLd } from '@/components/Chrome'
import { POSTS, seriesIsReady, seriesParts } from '@/content/posts'
import { SERIES } from '@/content/series'
import { breadcrumbSchema, buildMetadata, itemListSchema } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Writing — Knowledge Graphs, AI Agents, RAG & LLM Cost',
  description:
    'Practical notes from Deepak Kushwaha on ontology-grounded RAG, intent routing, agentic software delivery and running AI systems in production.',
  path: '/writing',
})

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

export default function WritingIndex() {
  // A series is shown once it is fully planned or has a published part.
  const series = SERIES.filter((item) => seriesIsReady(item.slug) || seriesParts(item.slug).some((part) => part.post))

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Writing', path: '/writing' }])} />
      <JsonLd data={itemListSchema('Articles', POSTS.map((post) => ({ name: post.title, path: `/writing/${post.slug}` })))} />

      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Writing' }]} />
          <h1 className="h1">
            Notes from building AI that has to <em>work</em>.
          </h1>
          <p className="lede">Short, practical pieces on the decisions that separate a demo from a production system.</p>
        </div>
      </section>

      {series.length > 0 && (
        <section className="section tight">
          <div className="wrap">
            <div className="rows">
              {series.map((item) => {
                const parts = seriesParts(item.slug)
                const published = parts.filter((part) => part.post).length
                return (
                  <Link key={item.slug} href={`/writing/series/${item.slug}`} className="row reveal">
                    <div>
                      <p className="row-meta" style={{ marginTop: 0 }}>
                        Series · {published} of {parts.length} published
                      </p>
                    </div>
                    <div className="stack" style={{ gap: 8 }}>
                      <h2 className="row-title">{item.title}</h2>
                      <p>{item.description}</p>
                    </div>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      <section className="section tight">
        <div className="wrap">
          <div className="rows">
            <Link href="/ai-learning-tree" className="row reveal">
              <div>
                <p className="row-meta" style={{ marginTop: 0 }}>
                  Interactive · 3D map
                </p>
              </div>
              <div className="stack" style={{ gap: 8 }}>
                <h2 className="row-title">The AI Learning Tree</h2>
                <p>The whole AI field as one tree, from mathematics to production AI systems, with what to learn first and the best free link for each part.</p>
              </div>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="rows">
            {POSTS.map((post) => (
              <Link key={post.slug} href={`/writing/${post.slug}`} className="row reveal">
                <div>
                  <p className="row-meta" style={{ marginTop: 0 }}>
                    {post.category} · {formatDate(post.publishedAt)}
                  </p>
                </div>
                <div className="stack" style={{ gap: 8 }}>
                  <h2 className="row-title">{post.title}</h2>
                  <p>{post.description}</p>
                </div>
                <span className="mono muted">{post.readMinutes} MIN</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
