import type { Metadata } from 'next'
import Link from 'next/link'

import { ContactBand, Crumbs, Faq, JsonLd } from '@/components/Chrome'
import OfferCard from '@/components/OfferCard'
import { DISCOVERY_CALL, OFFERS, formatUSD } from '@/content/offers'
import { breadcrumbSchema, buildMetadata, faqSchema, offerServiceSchema } from '@/lib/seo'

const lowest = Math.min(...OFFERS.map((offer) => offer.priceUSD))

export const metadata: Metadata = buildMetadata({
  title: `Services & Pricing — Web Apps, Mobile Apps & AI Agents from ${formatUSD(lowest)}`,
  description: `Fixed starting prices for websites, web app MVPs, mobile apps, custom AI agents and knowledge graph sprints, built by an AI architect. From ${formatUSD(lowest)}, with a written scope before any code.`,
  path: '/services',
  keywords: ['affordable web app development', 'MVP development pricing', 'AI agent development cost', 'mobile app development cost', 'hire AI architect'],
})

const FAQS = [
  {
    q: 'Are these final prices?',
    a: 'They are starting prices for a typical small scope. After a free 30-minute call you get a written scope and a fixed quote. The quote does not change unless the scope does.',
  },
  {
    q: 'How do payments work?',
    a: 'Half to start and half on delivery for fixed-price builds. Retainers are billed monthly in advance and can be cancelled at any time.',
  },
  {
    q: 'What will it cost to run after launch?',
    a: 'Every build ships with a running-cost table: hosting, any third-party services and, for AI features, a monthly model-usage estimate with a hard spend cap. Most small products run for a few dollars a month.',
  },
  {
    q: 'Do you work with clients outside India?',
    a: 'Yes. I work remotely with clients worldwide and currently lead a team split between the Netherlands and India. Invoices can be raised in US dollars, euros or Indian rupees.',
  },
]

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])} />
      <JsonLd data={faqSchema(FAQS)} />
      {OFFERS.map((offer) => (
        <JsonLd key={offer.slug} data={offerServiceSchema(offer)} />
      ))}

      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Services' }]} />
          <h1 className="h1">
            Senior engineering at a price a <em>founder</em> can say yes to.
          </h1>
          <p className="lede">
            Six ways to work with me, each with a starting price. Builds are delivered through an agentic pipeline
            with my review on the architecture and every merge, which is how the numbers stay this low.
          </p>
          <div className="btn-row">
            <Link href="/contact" className="btn btn-primary">
              Get a fixed quote
            </Link>
            <span className="chip accent">{DISCOVERY_CALL.name}: free, 30 minutes</span>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="grid grid-3">
            {OFFERS.map((offer) => (
              <OfferCard key={offer.slug} offer={offer} />
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">Every engagement</span>
            <h2 className="h2">What you always get.</h2>
          </div>
          <ol className="numbered">
            <li>
              <div>
                <h3 className="h3">A written scope and a fixed price</h3>
                <p>You know what will be built and what it costs before any work starts.</p>
              </div>
            </li>
            <li>
              <div>
                <h3 className="h3">Ownership from day one</h3>
                <p>The repository, hosting and domain are in your name. Take the code anywhere, at any time.</p>
              </div>
            </li>
            <li>
              <div>
                <h3 className="h3">Working previews, not status reports</h3>
                <p>A live link you can click through every few days while the build is in progress.</p>
              </div>
            </li>
            <li>
              <div>
                <h3 className="h3">Running costs under control</h3>
                <p>Deployed with usage limits and a cost table, so the monthly bill is known in advance.</p>
              </div>
            </li>
            <li>
              <div>
                <h3 className="h3">Built to be found</h3>
                <p>Server-rendered pages, structured data and fast load times are part of the first commit.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap two-col">
          <div className="sticky">
            <span className="eyebrow">Pricing questions</span>
            <h2 className="h2">The practical details.</h2>
          </div>
          <Faq items={FAQS} />
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <ContactBand title="Not sure which one fits? Ask." subject="Which service fits my project?" />
        </div>
      </section>
    </>
  )
}
