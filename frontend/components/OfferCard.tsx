import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { type Offer, formatINR, formatUSD } from '@/content/offers'

export default function OfferCard({ offer }: { offer: Offer }) {
  return (
    <article className="card is-link reveal">
      <div className="card-top">
        <span className="chip accent">{offer.timeline}</span>
        <ArrowUpRight size={18} className="muted" aria-hidden="true" />
      </div>
      <h3 className="h3">
        <Link href={`/services/${offer.slug}`} className="card-cover">
          {offer.name}
        </Link>
      </h3>
      <p>{offer.short}</p>
      <div className="card-foot">
        <div className="price">
          <span className="price-from">From</span>
          <span className="price-value">
            {formatUSD(offer.priceUSD)}
            {offer.unit && <span className="price-unit">{offer.unit}</span>}
          </span>
        </div>
        <span className="price-alt">{formatINR(offer.priceINR)}</span>
      </div>
    </article>
  )
}
