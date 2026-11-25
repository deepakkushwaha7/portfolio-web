import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'

import { ContactBand, Crumbs, Faq, JsonLd } from '@/components/Chrome'
import { getExpertise } from '@/content/expertise'
import { OFFERS, formatINR, getOffer, priceLabel } from '@/content/offers'
import { breadcrumbSchema, buildMetadata, faqSchema, offerServiceSchema } from '@/lib/seo'
import { mailtoHref } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return OFFERS.map((offer) => ({ slug: offer.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const offer = getOffer(slug)
  if (!offer) return {}
  return buildMetadata({
    title: `${offer.name} — from ${priceLabel(offer)}`,
    description: `${offer.summary.split('. ')[0]}. From ${priceLabel(offer)}, ${offer.timeline}.`,
    path: `/services/${offer.slug}`,
    keywords: offer.keywords,
  })
}

export default async function OfferPage({ params }: Props) {
  const { slug } = await params
  const offer = getOffer(slug)
  if (!offer) notFound()

  const related = offer.relatedExpertise.map(getExpertise).filter((item) => item !== undefined)

  return (
    <>
      <JsonLd data={offerServiceSchema(offer)} />
      <JsonLd data={faqSchema(offer.faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: offer.name, path: `/services/${offer.slug}` },
        ])}
      />

      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: offer.name }]} />
          <span className="eyebrow">{offer.audience}</span>
          <h1 className="h1">{offer.headline}</h1>
          <p className="lede">{offer.summary}</p>
          <div className="price">
            <span className="price-from">From</span>
            <span className="price-value">{priceLabel(offer)}</span>
            <span className="price-alt">
              {formatINR(offer.priceINR)}
              {offer.unit} · {offer.timeline}
            </span>
          </div>
          <div className="btn-row">
            <a href={mailtoHref(`Quote request: ${offer.name}`)} className="btn btn-primary">
              Get a fixed quote <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <Link href={`/contact?service=${offer.slug}`} className="btn btn-ghost">
              Build a brief
            </Link>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">Included</span>
            <h2 className="h2">What you get.</h2>
          </div>
          <div className="stack-lg">
            <ul className="check-list">
              {offer.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="grid grid-2">
              <div className="card">
                <h3 className="h3">A good fit for</h3>
                <ul className="point-list">
                  {offer.goodFor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="card">
                <h3 className="h3">Not the right fit for</h3>
                <p>{offer.notFor}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Process</span>
            <h2 className="h2">How it runs.</h2>
          </div>
          <ol className="steps">
            {offer.process.map((step) => (
              <li key={step.step}>
                <h3 className="h3">{step.step}</h3>
                <p>{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">Questions</span>
            <h2 className="h2">Good to know.</h2>
            {related.length > 0 && (
              <div className="stack">
                <span className="mono muted">RELATED EXPERTISE</span>
                {related.map((item) => (
                  <Link key={item.slug} href={`/expertise/${item.slug}`} className="link-arrow">
                    {item.name} <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Faq items={offer.faqs} />
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <ContactBand title="Want a fixed quote? Tell me about it." subject={`Quote request: ${offer.name}`} />
        </div>
      </section>
    </>
  )
}
