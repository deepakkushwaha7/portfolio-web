import Link from 'next/link'
import { ArrowUpRight, Mail, Menu, MessageCircle, Phone, X } from 'lucide-react'

import { EXPERTISE } from '@/content/expertise'
import { OFFERS } from '@/content/offers'
import { CONTACT, NAV_LINKS, PERSON, mailtoHref, telHref, whatsappHref } from '@/lib/site'

const WHATSAPP_GREETING = 'Hi Deepak, I found your website and would like to talk about a project.'

/** Site header. Server-rendered; the mobile menu uses <details>, so it ships no JavaScript. */
export function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Link href="/" className="logo" aria-label={`${PERSON.name}, home`}>
          <span className="logo-mark" aria-hidden="true">
            dk
          </span>
          <span>{PERSON.name}</span>
        </Link>

        <nav className="nav-links" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <Link href="/contact" className="btn btn-primary btn-sm nav-cta">
            Start a project <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <details className="nav-menu">
            <summary aria-label="Menu">
              <Menu size={20} className="icon-open" aria-hidden="true" />
              <X size={20} className="icon-close" aria-hidden="true" />
            </summary>
            <nav className="nav-sheet" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
              <Link href="/contact">Start a project</Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="stack">
            <Link href="/" className="logo">
              <span className="logo-mark" aria-hidden="true">
                dk
              </span>
              <span>{PERSON.name}</span>
            </Link>
            <p className="muted" style={{ maxWidth: '34ch', fontSize: '0.94rem' }}>
              AI architect and CTO. I design agentic systems, knowledge graphs and RAG, and build web and mobile
              products at a price a founder can afford.
            </p>
          </div>
          <div>
            <h2>Services</h2>
            <ul>
              {OFFERS.map((offer) => (
                <li key={offer.slug}>
                  <Link href={`/services/${offer.slug}`}>{offer.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Expertise</h2>
            <ul>
              {EXPERTISE.map((item) => (
                <li key={item.slug}>
                  <Link href={`/expertise/${item.slug}`}>{item.navLabel}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={mailtoHref('Project enquiry')}>{CONTACT.email}</a>
              </li>
              <li>
                <a href={telHref}>{CONTACT.phoneDisplay}</a>
              </li>
              <li>
                <a href={whatsappHref(WHATSAPP_GREETING)} rel="noopener">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={PERSON.linkedin} rel="me noopener">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={PERSON.github} rel="me noopener">
                  GitHub
                </a>
              </li>
              <li>
                <Link href="/mock-interview">Mock interviews</Link>
              </li>
              <li>
                <Link href="/glossary">AI glossary</Link>
              </li>
              <li>
                <a href="/feed.xml">RSS feed</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <span>
            © {new Date().getFullYear()} {PERSON.name}. {PERSON.city}, India. Working with clients worldwide.
          </span>
          <span>Built and deployed with an agentic pipeline.</span>
        </div>
      </div>
    </footer>
  )
}

/** Always-visible contact actions on small screens. */
export function ContactDock() {
  return (
    <nav className="dock" aria-label="Quick contact">
      <a href={telHref}>
        <Phone size={16} aria-hidden="true" /> Call
      </a>
      <a href={whatsappHref(WHATSAPP_GREETING)} rel="noopener">
        <MessageCircle size={16} aria-hidden="true" /> WhatsApp
      </a>
      <Link href="/contact">
        <Mail size={16} aria-hidden="true" /> Start a project
      </Link>
    </nav>
  )
}

/** The three direct channels, used at the end of most pages. */
export function ContactBand({
  title = 'Tell me what you want to build.',
  subject = 'Project enquiry',
}: {
  title?: string
  subject?: string
}) {
  return (
    <div className="contact-band reveal">
      <span className="eyebrow">{CONTACT.responseTime}</span>
      <h2 className="h2">{title}</h2>
      <p className="lede">
        The first call is free and takes 30 minutes. You leave with a scope outline and a price range, whether or not
        we work together.
      </p>
      <div className="channels">
        <a className="channel" href={mailtoHref(subject)}>
          <span className="channel-label">
            <Mail size={14} aria-hidden="true" /> Email
          </span>
          <span className="channel-value">{CONTACT.email}</span>
        </a>
        <a className="channel" href={telHref}>
          <span className="channel-label">
            <Phone size={14} aria-hidden="true" /> Call
          </span>
          <span className="channel-value">{CONTACT.phoneDisplay}</span>
        </a>
        <a className="channel" href={whatsappHref(WHATSAPP_GREETING)} rel="noopener">
          <span className="channel-label">
            <MessageCircle size={14} aria-hidden="true" /> WhatsApp
          </span>
          <span className="channel-value">Message me directly</span>
        </a>
      </div>
      <Link href="/contact" className="link-arrow">
        Or build a project brief in one minute <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </div>
  )
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

export function Crumbs({ items }: { items: { name: string; path?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="crumbs">
        {items.map((item) => (
          <li key={item.name}>{item.path ? <Link href={item.path}>{item.name}</Link> : <span>{item.name}</span>}</li>
        ))}
      </ol>
    </nav>
  )
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.q}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  )
}
