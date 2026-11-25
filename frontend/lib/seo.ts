import type { Metadata } from 'next'

import type { Offer } from '@/content/offers'
import type { Post } from '@/content/posts'
import { CONTACT, PERSON, SITE_URL } from '@/lib/site'

const DEFAULT_OG_IMAGE = '/opengraph-image'

export const PERSON_ID = `${SITE_URL}/#person`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const BUSINESS_ID = `${SITE_URL}/#business`

export function buildMetadata(input: {
  title: string
  description: string
  path: string
  keywords?: string[]
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  absoluteTitle?: boolean
}): Metadata {
  const { title, description, path, keywords, type = 'website' } = input
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`

  return {
    title: input.absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: PERSON.name,
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: title }],
      locale: 'en_US',
      type,
      ...(type === 'article'
        ? {
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime,
            authors: [PERSON.name],
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  }
}

const KNOWS_ABOUT = [
  'AI architecture',
  'Agentic AI',
  'Multi-agent systems',
  'AI agents',
  'Model Context Protocol',
  'Knowledge graphs',
  'Ontology design',
  'Taxonomy design',
  'GraphRAG',
  'Retrieval-augmented generation',
  'Intent classification',
  'Small language models',
  'LLMOps',
  'LLM evaluation',
  'AI cost governance',
  'Agentic software development lifecycle',
  'Claude Code',
  'Multi-tenant SaaS architecture',
  'Engineering leadership',
  'EU AI Act',
]

/** Site-wide graph: who Deepak is, the site, and the services business. */
export function siteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: PERSON.name,
        givenName: PERSON.givenName,
        familyName: PERSON.familyName,
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        jobTitle: PERSON.title,
        description:
          'Deepak Kushwaha is an AI Architect and CTO with 9+ years in software and 4.5 years building AI systems in production. He designs agentic and multi-agent systems, knowledge-graph and ontology-grounded RAG, and cost-governed LLM platforms, and is Chief Technology Officer at Metis Labs B.V.',
        worksFor: { '@type': 'Organization', name: 'Metis Labs B.V.', url: PERSON.companyUrl },
        email: CONTACT.email,
        telephone: CONTACT.phoneE164,
        address: {
          '@type': 'PostalAddress',
          addressLocality: PERSON.city,
          addressRegion: PERSON.region,
          addressCountry: PERSON.country,
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Visvesvaraya Technological University',
        },
        award: [
          'Best Performer (Engineering), Turno',
          'Super Coder Award, Tally Solutions',
          'Google India Challenge Scholarship 2018',
        ],
        knowsAbout: KNOWS_ABOUT,
        sameAs: [PERSON.linkedin, PERSON.github],
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: PERSON.name,
        url: SITE_URL,
        inLanguage: 'en',
        publisher: { '@id': PERSON_ID },
      },
      {
        '@type': 'ProfessionalService',
        '@id': BUSINESS_ID,
        name: 'Deepak Kushwaha — AI architecture and product engineering',
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        founder: { '@id': PERSON_ID },
        email: CONTACT.email,
        telephone: CONTACT.phoneE164,
        priceRange: '$$',
        areaServed: 'Worldwide',
        address: {
          '@type': 'PostalAddress',
          addressLocality: PERSON.city,
          addressRegion: PERSON.region,
          addressCountry: PERSON.country,
        },
        knowsAbout: KNOWS_ABOUT,
      },
    ],
  }
}

export function profilePageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/about#profilepage`,
    url: `${SITE_URL}/about`,
    name: `About ${PERSON.name}`,
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: { '@id': PERSON_ID },
  }
}

export function offerServiceSchema(offer: Offer) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/services/${offer.slug}#service`,
    name: offer.name,
    description: offer.summary,
    url: `${SITE_URL}/services/${offer.slug}`,
    provider: { '@id': BUSINESS_ID },
    areaServed: 'Worldwide',
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/services/${offer.slug}`,
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'USD',
        minPrice: offer.priceUSD,
      },
      availability: 'https://schema.org/InStock',
    },
  }
}

export function serviceSchema(input: { name: string; description: string; path: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.name,
    description: input.description,
    url: `${SITE_URL}${input.path}`,
    provider: { '@id': BUSINESS_ID },
    areaServed: 'Worldwide',
  }
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  }
}

export function articleSchema(post: Post) {
  const url = `${SITE_URL}/blog/${post.slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: url,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    image: `${SITE_URL}/opengraph-image`,
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
    keywords: post.keywords.join(', '),
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path === '/' ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  }
}
