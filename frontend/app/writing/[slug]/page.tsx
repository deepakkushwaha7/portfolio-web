import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'

import { ContactBand, Crumbs, JsonLd } from '@/components/Chrome'
import { ArticleFigure } from '@/components/ArticleFigures'
import { VideoEmbed } from '@/components/VideoEmbed'
import { getExpertise } from '@/content/expertise'
import { type FigureName } from '@/content/figures'
import { POSTS, getPost, seriesParts } from '@/content/posts'
import { getSeries } from '@/content/series'
import { articleSchema, breadcrumbSchema, buildMetadata } from '@/lib/seo'
import { ENTITY_STATEMENT, PERSON } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return buildMetadata({
    title: post.title,
    description: post.description,
    // Every article is canonical to its own URL on this domain, so copies
    // syndicated to Medium or LinkedIn credit this page.
    path: `/writing/${post.slug}`,
    keywords: post.keywords,
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    image: `/writing/${post.slug}/opengraph-image`,
  })
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const expertise = post.relatedExpertise ? getExpertise(post.relatedExpertise) : undefined
  const series = post.series ? getSeries(post.series.slug) : undefined
  const parts = series ? seriesParts(series.slug) : []
  const next = post.series ? parts.find((part) => part.part === post.series!.part + 1) : undefined

  return (
    <>
      <JsonLd data={articleSchema(post)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Writing', path: '/writing' },
          ...(series ? [{ name: series.title, path: `/writing/series/${series.slug}` }] : []),
          { name: post.title, path: `/writing/${post.slug}` },
        ])}
      />

      <div className="read-progress" aria-hidden="true" />
      <article>
        <header className="page-hero">
          <div className="wrap">
            <Crumbs
              items={[
                { name: 'Home', path: '/' },
                { name: 'Writing', path: '/writing' },
                series ? { name: series.title, path: `/writing/series/${series.slug}` } : { name: post.category },
              ]}
            />
            {series && post.series && (
              <span className="eyebrow">
                {series.title} · Part {post.series.part} of {series.parts.length}
              </span>
            )}
            <h1 className="h1" style={{ maxWidth: '22ch' }}>
              {post.title}
            </h1>
            <p className="lede">{post.description}</p>
            <p className="hero-meta">
              <span>
                By{' '}
                <Link href="/about" rel="author">
                  <strong>{PERSON.name}</strong>
                </Link>
              </span>
              <span>
                Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
              </span>
              <span>{post.readMinutes} min read</span>
            </p>
          </div>
        </header>

        <section className="section tight">
          <div className="wrap">
            <div className="prose">
              {post.youtubeId && <VideoEmbed id={post.youtubeId} title={post.title} />}
              {post.takeaways.length > 0 && (
                <aside className="takeaways" aria-label="Key takeaways">
                  <h2>Key takeaways</h2>
                  <ul>
                    {post.takeaways.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </aside>
              )}
              {/* Markdown from content/writing/, written by the site owner and rendered at build time.
                  Figure markers split the HTML; odd entries are figure names (validated at load). */}
              {post.html.split(/<figure data-figure="([a-z0-9-]+)"><\/figure>\n?/).map((part, index) =>
                index % 2 === 1 ? (
                  <ArticleFigure key={index} name={part as FigureName} />
                ) : part.trim() ? (
                  <div key={index} className="article-body" dangerouslySetInnerHTML={{ __html: part }} />
                ) : null,
              )}
              {series && (
                <p>
                  {next?.post ? (
                    <Link href={`/writing/${next.post.slug}`} className="link-arrow">
                      Next in {series.title}: {next.post.title} <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  ) : (
                    <Link href={`/writing/series/${series.slug}`} className="link-arrow">
                      All parts of {series.title} <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  )}
                </p>
              )}
              {expertise && (
                <p>
                  <Link href={`/expertise/${expertise.slug}`} className="link-arrow">
                    How I work on {expertise.name} <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </p>
              )}
              <aside className="author-box" aria-label="About the author">
                <span className="logo-mark" aria-hidden="true">
                  dk
                </span>
                <div>
                  <p>
                    <strong>About the author.</strong> {ENTITY_STATEMENT}
                  </p>
                  <Link href="/about" className="link-arrow" rel="author">
                    More about {PERSON.givenName} <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </article>

      <section className="section tight">
        <div className="wrap">
          <ContactBand title="Facing this in your own system?" subject={`About your article: ${post.title}`} />
        </div>
      </section>
    </>
  )
}
