import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'

import { ContactBand, Crumbs, JsonLd } from '@/components/Chrome'
import { getExpertise } from '@/content/expertise'
import { POSTS, getPost } from '@/content/posts'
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
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  })
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const expertise = getExpertise(post.relatedExpertise)

  return (
    <>
      <JsonLd data={articleSchema(post)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Writing', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />

      <article>
        <header className="page-hero">
          <div className="wrap">
            <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Writing', path: '/blog' }, { name: post.category }]} />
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
              <aside className="takeaways" aria-label="Key takeaways">
                <h2>Key takeaways</h2>
                <ul>
                  {post.takeaways.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </aside>
              {post.body.map((block, index) => {
                if (block.type === 'h2') return <h2 key={index}>{block.text}</h2>
                if (block.type === 'quote') return <blockquote key={index}>{block.text}</blockquote>
                if (block.type === 'table')
                  return (
                    <div key={index} className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            {block.headers.map((header, cell) => (
                              <th key={cell} scope="col">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {block.rows.map((row) => (
                            <tr key={row[0]}>
                              {row.map((value, cell) =>
                                cell === 0 ? (
                                  <th key={cell} scope="row">
                                    {value}
                                  </th>
                                ) : (
                                  <td key={cell}>{value}</td>
                                ),
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )
                if (block.type === 'ul')
                  return (
                    <ul key={index}>
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )
                return <p key={index}>{block.text}</p>
              })}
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
