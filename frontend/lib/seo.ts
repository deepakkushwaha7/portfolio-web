import type { Metadata } from 'next'

import { EXPERTISE } from '@/content/expertise'
import type { Term } from '@/content/glossary'
import { OFFERS, type Offer } from '@/content/offers'
import { POSTS, type Post } from '@/content/posts'
import { EXPERTISE_ENTITIES, TERM_ENTITIES, type EntityKey, thing, things } from '@/lib/entities'
import { CONTACT, ENTITY_STATEMENT, PERSON, SITE_URL } from '@/lib/site'

const DEFAULT_OG_IMAGE = '/opengraph-image'

/**
 * Stable identifiers for the entities this site describes. Every page refers
 * to the same nodes by @id, so crawlers assemble one graph for the whole site
 * instead of a separate, unconnected description per page.
 */
export const PERSON_ID = `${SITE_URL}/#person`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const BUSINESS_ID = `${SITE_URL}/#business`
export const EMPLOYER_ID = `${SITE_URL}/#employer`
export const GLOSSARY_ID = `${SITE_URL}/glossary#termset`

/** The About page is the entity home: the one page that is about Deepak himself. */
export const ENTITY_HOME = `${SITE_URL}/about`

export function buildMetadata(input: {
  title: string
  description: string
  path: string
  keywords?: string[]
  type?: 'website' | 'article' | 'profile'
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
    // Page metadata replaces the layout's `alternates` wholesale, so the feed is repeated here.
    alternates: { canonical: url, types: { 'application/rss+xml': [{ url: '/feed.xml', title: `${PERSON.name} — Writing` }] } },
    openGraph: {
      title,
      description,
      url,
      siteName: PERSON.name,
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: title }],
      locale: 'en_US',
      type,
      ...(type === 'article'
        ? { publishedTime: input.publishedTime, modifiedTime: input.modifiedTime, authors: [ENTITY_HOME] }
        : {}),
      ...(type === 'profile' ? { firstName: PERSON.givenName, lastName: PERSON.familyName } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: [DEFAULT_OG_IMAGE] },
  }
}

const PERSON_TOPICS: EntityKey[] = [
  'ai',
  'knowledgeGraph',
  'ontology',
  'taxonomy',
  'rag',
  'agent',
  'multiAgent',
  'llm',
  'mcp',
  'semanticSearch',
  'vectorDatabase',
  'softwareArchitecture',
  'saas',
]

const EXTRA_TOPICS = [
  'AI architecture',
  'Agentic AI',
  'GraphRAG',
  'Ontology-grounded RAG',
  'Intent classification',
  'Small language models',
  'LLMOps',
  'LLM evaluation',
  'AI cost governance',
  'Agentic software development lifecycle',
  'Engineering leadership',
]

/** Site-wide graph: the person, his employer, the site and the services business. */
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
        mainEntityOfPage: ENTITY_HOME,
        image: `${SITE_URL}/opengraph-image`,
        jobTitle: PERSON.title,
        description: ENTITY_STATEMENT,
        // Tells this Deepak Kushwaha apart from others with the same name.
        disambiguatingDescription: 'AI architect and Chief Technology Officer of Metis Labs B.V., based in Bengaluru, India',
        worksFor: { '@id': EMPLOYER_ID },
        hasOccupation: [
          {
            '@type': 'Occupation',
            name: 'AI Architect',
            occupationLocation: { '@type': 'Country', name: 'India' },
            skills: 'Agentic and multi-agent systems, knowledge graphs, ontology design, GraphRAG, RAG, LLMOps, AI cost governance',
          },
          {
            '@type': 'Occupation',
            name: 'Chief Technology Officer',
            sameAs: thing('cto').sameAs,
            occupationLocation: { '@type': 'Country', name: 'Netherlands' },
          },
        ],
        email: CONTACT.email,
        telephone: CONTACT.phoneE164,
        address: {
          '@type': 'PostalAddress',
          addressLocality: PERSON.city,
          addressRegion: PERSON.region,
          addressCountry: PERSON.country,
        },
        homeLocation: { '@type': 'City', name: 'Bengaluru', sameAs: 'https://en.wikipedia.org/wiki/Bengaluru' },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Visvesvaraya Technological University',
          sameAs: 'https://en.wikipedia.org/wiki/Visvesvaraya_Technological_University',
        },
        award: [
          'Best Performer (Engineering), Turno',
          'Super Coder Award, Tally Solutions',
          'Google India Challenge Scholarship 2018',
        ],
        knowsAbout: [...things(PERSON_TOPICS), ...EXTRA_TOPICS],
        sameAs: [PERSON.linkedin, PERSON.github],
        subjectOf: POSTS.map((post) => ({ '@id': `${SITE_URL}/blog/${post.slug}#article` })),
      },
      {
        '@type': 'Organization',
        '@id': EMPLOYER_ID,
        name: 'Metis Labs B.V.',
        alternateName: 'Metis Labs',
        url: PERSON.companyUrl,
        address: { '@type': 'PostalAddress', addressCountry: 'NL' },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: PERSON.name,
        alternateName: 'deepakkushwaha.com',
        url: SITE_URL,
        inLanguage: 'en',
        about: { '@id': PERSON_ID },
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
        knowsAbout: [...things(PERSON_TOPICS), ...EXTRA_TOPICS],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Services',
          itemListElement: [
            ...OFFERS.map((offer) => ({
              '@type': 'Offer',
              itemOffered: { '@id': `${SITE_URL}/services/${offer.slug}#service` },
            })),
            ...EXPERTISE.map((item) => ({
              '@type': 'Offer',
              itemOffered: { '@id': `${SITE_URL}/expertise/${item.slug}#service` },
            })),
          ],
        },
      },
    ],
  }
}

export function profilePageSchema(dateModified: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${ENTITY_HOME}#profilepage`,
    url: ENTITY_HOME,
    name: `About ${PERSON.name}`,
    dateModified,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': PERSON_ID },
    mainEntity: { '@id': PERSON_ID },
  }
}

export function offerServiceSchema(offer: Offer) {
  const url = `${SITE_URL}/services/${offer.slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: offer.name,
    serviceType: offer.name,
    description: offer.summary,
    url,
    provider: { '@id': BUSINESS_ID },
    areaServed: 'Worldwide',
    audience: { '@type': 'Audience', audienceType: offer.audience },
    about: offer.relatedExpertise.flatMap((slug) => things(EXPERTISE_ENTITIES[slug] ?? [])),
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: 'USD',
      priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'USD', minPrice: offer.priceUSD },
      availability: 'https://schema.org/InStock',
    },
  }
}

export function expertiseServiceSchema(input: { slug: string; name: string; description: string }) {
  const url = `${SITE_URL}/expertise/${input.slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: input.name,
    serviceType: input.name,
    description: input.description,
    url,
    provider: { '@id': BUSINESS_ID },
    areaServed: 'Worldwide',
    about: things(EXPERTISE_ENTITIES[input.slug] ?? []),
  }
}

export function serviceSchema(input: { name: string; description: string; path: string; about?: EntityKey[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}${input.path}#service`,
    name: input.name,
    serviceType: input.name,
    description: input.description,
    url: `${SITE_URL}${input.path}`,
    provider: { '@id': BUSINESS_ID },
    areaServed: 'Worldwide',
    about: things(input.about ?? []),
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
  const entities = EXPERTISE_ENTITIES[post.relatedExpertise] ?? []
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.description,
    abstract: post.takeaways.join(' '),
    url,
    mainEntityOfPage: url,
    isPartOf: { '@id': WEBSITE_ID },
    inLanguage: 'en',
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    image: `${SITE_URL}/opengraph-image`,
    author: { '@id': PERSON_ID, '@type': 'Person', name: PERSON.name, url: ENTITY_HOME },
    publisher: { '@id': PERSON_ID },
    articleSection: post.category,
    keywords: post.keywords.join(', '),
    timeRequired: `PT${post.readMinutes}M`,
    about: things(entities.slice(0, 2)),
    mentions: things(entities.slice(2)),
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.takeaways'] },
  }
}

export function definedTermSchema(term: Term) {
  const url = `${SITE_URL}/glossary/${term.slug}`
  const entity = TERM_ENTITIES[term.slug]
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    '@id': `${url}#term`,
    name: term.term,
    ...(term.aka ? { alternateName: term.aka } : {}),
    description: term.definition,
    url,
    inDefinedTermSet: { '@id': GLOSSARY_ID },
    ...(entity ? { sameAs: thing(entity).sameAs } : {}),
  }
}

export function definedTermSetSchema(terms: Term[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': GLOSSARY_ID,
    name: 'AI architecture glossary',
    url: `${SITE_URL}/glossary`,
    creator: { '@id': PERSON_ID },
    hasDefinedTerm: terms.map((term) => ({ '@id': `${SITE_URL}/glossary/${term.slug}#term` })),
  }
}

/** An ordered list of the pages an index page links to. */
export function itemListSchema(name: string, items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: `${SITE_URL}${item.path}`,
    })),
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
