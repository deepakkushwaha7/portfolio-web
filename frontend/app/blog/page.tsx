import type { Metadata } from 'next'
import Link from 'next/link'

import { Crumbs, JsonLd } from '@/components/Chrome'
import { POSTS } from '@/content/posts'
import { breadcrumbSchema, buildMetadata, itemListSchema } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Writing — Knowledge Graphs, AI Agents, RAG & LLM Cost',
  description:
    'Practical notes from Deepak Kushwaha on ontology-grounded RAG, intent routing, agentic software delivery and running AI systems in production.',
  path: '/blog',
})

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

export default function BlogIndex() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Writing', path: '/blog' }])} />
      <JsonLd data={itemListSchema('Articles', POSTS.map((post) => ({ name: post.title, path: `/blog/${post.slug}` })))} />

      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Writing' }]} />
          <h1 className="h1">
            Notes from building AI that has to <em>work</em>.
          </h1>
          <p className="lede">Short, practical pieces on the decisions that separate a demo from a production system.</p>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="rows">
            {POSTS.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="row reveal">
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
