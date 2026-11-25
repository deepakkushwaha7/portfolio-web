import Link from 'next/link'

export const metadata = { title: 'Page not found', robots: { index: false, follow: true } }

export default function NotFound() {
  return (
    <section className="page-hero" style={{ borderBottom: 0 }}>
      <div className="wrap">
        <span className="eyebrow">404</span>
        <h1 className="h1">That page isn’t here.</h1>
        <p className="lede">It may have moved when the site was rebuilt. These will get you where you were going.</p>
        <div className="btn-row">
          <Link href="/" className="btn btn-primary">
            Home
          </Link>
          <Link href="/services" className="btn btn-ghost">
            Services and pricing
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            Contact
          </Link>
        </div>
      </div>
    </section>
  )
}
