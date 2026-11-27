import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'

import { ContactBand, Crumbs, Faq, JsonLd } from '@/components/Chrome'
import OfferCard from '@/components/OfferCard'
import { EXPERTISE, getExpertise } from '@/content/expertise'
import { getOffer } from '@/content/offers'
import { POSTS } from '@/content/posts'
import { TERMS } from '@/content/glossary'
import { breadcrumbSchema, buildMetadata, expertiseServiceSchema, faqSchema } from '@/lib/seo'
import { mailtoHref } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return EXPERTISE.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const item = getExpertise(slug)
  if (!item) return {}
  return buildMetadata({
    title: item.title,
    description: item.description,
    path: `/expertise/${item.slug}`,
    keywords: item.keywords,
  })
}

export default async function ExpertisePage({ params }: Props) {
  const { slug } = await params
  const item = getExpertise(slug)
  if (!item) notFound()

  const offers = item.relatedOffers.map(getOffer).filter((offer) => offer !== undefined)
  const articles = POSTS.filter((post) => post.relatedExpertise === item.slug)
  const faqs = [{ q: item.definition.term, a: item.definition.text }, ...item.faqs]
  const terms = TERMS.filter((term) => term.expertise === item.slug)

  return (
    <>
      <JsonLd data={expertiseServiceSchema({ slug: item.slug, name: item.name, description: item.description })} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Expertise', path: '/expertise' },
          { name: item.name, path: `/expertise/${item.slug}` },
        ])}
      />

      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Expertise', path: '/expertise' }, { name: item.navLabel }]} />
          <span className="eyebrow">
            {item.name} · {item.years}
          </span>
          <h1 className="h1">{item.headline}</h1>
          <p className="lede">{item.lede}</p>
          <div className="btn-row">
            <a href={mailtoHref(`Enquiry: ${item.name}`)} className="btn btn-primary">
              Talk to me about this <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <Link href="/services" className="btn btn-ghost">
              Services and pricing
            </Link>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap stack-lg">
          <dl className="stats">
            {item.proof.map((proof) => (
              <div className="stat" key={proof.label}>
                <dt className="stat-value">{proof.value}</dt>
                <dd className="stat-label">{proof.label}</dd>
              </div>
            ))}
            <div className="stat">
              <dt className="stat-value">9+ yrs</dt>
              <dd className="stat-label">in software engineering</dd>
            </div>
          </dl>
          <div className="definition">
            <h2 className="h3">{item.definition.term}</h2>
            <p>{item.definition.text}</p>
            {terms.length > 0 && (
              <p className="chips" aria-label="Related glossary terms">
                {terms.map((term) => (
                  <Link key={term.slug} href={`/glossary/${term.slug}`} className="chip">
                    {term.term}
                  </Link>
                ))}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">The problem</span>
            <h2 className="h2">Where teams get stuck.</h2>
          </div>
          <ul className="point-list" style={{ fontSize: '1.08rem', gap: 18 }}>
            {item.problems.map((problem) => (
              <li key={problem}>{problem}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">The approach</span>
            <h2 className="h2">How I build it.</h2>
            <div className="chips">
              {item.stack.map((tool) => (
                <span key={tool} className="chip">
                  {tool}
                </span>
              ))}
            </div>
          </div>
          <ol className="numbered">
            {item.approach.map((step) => (
              <li key={step.title}>
                <div>
                  <h3 className="h3">{step.title}</h3>
                  <p>{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">Proof</span>
            <h2 className="h2">Where I have done it.</h2>
          </div>
          <div className="stack">
            <p className="lede">{item.proofNote}</p>
            <Link href="/work/metis-labs" className="link-arrow">
              Read the Metis Labs case study <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            {articles.map((post) => (
              <Link key={post.slug} href={`/writing/${post.slug}`} className="link-arrow">
                Article: {post.title} <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">Questions</span>
            <h2 className="h2">Asked often.</h2>
          </div>
          <Faq items={item.faqs} />
        </div>
      </section>

      {offers.length > 0 && (
        <section className="section tight">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Ways to engage</span>
              <h2 className="h2">Start with one of these.</h2>
            </div>
            <div className="grid grid-2">
              {offers.map((offer) => (
                <OfferCard key={offer.slug} offer={offer} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section tight">
        <div className="wrap">
          <ContactBand title="Need this on your product? Let’s talk." subject={`Enquiry: ${item.name}`} />
        </div>
      </section>
    </>
  )
}
