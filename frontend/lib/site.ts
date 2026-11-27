/**
 * Single source of truth for identity, contact channels and domains.
 * Change a value here and every page, schema and sitemap entry follows.
 */

export const SITE_HOST = 'deepakkushwaha.com'
export const SITE_URL = `https://${SITE_HOST}`

/** Hosts that must permanently redirect to SITE_HOST (domain migration + www). */
export const REDIRECT_HOSTS = [
  'www.deepakkushwaha.com',
  'deepakkushwaha.tech',
  'www.deepakkushwaha.tech',
]

export const PERSON = {
  name: 'Deepak Kushwaha',
  givenName: 'Deepak',
  familyName: 'Kushwaha',
  title: 'AI Architect & CTO',
  company: 'Metis Labs B.V.',
  /** Shown in brackets after the company name wherever the role is stated. */
  companyAka: 'The Branding Club',
  companyCountry: 'Netherlands',
  companyUrl: 'https://metislabs.eu',
  city: 'Bengaluru',
  region: 'Karnataka',
  country: 'IN',
  linkedin: 'https://www.linkedin.com/in/deepak8896484842',
  github: 'https://github.com/deepakkushwaha7',
  // Empty values are left out of links and schema.
  youtube: 'https://www.youtube.com/@AIBeyondtheDemo',
  /** Permanent channel URL: survives a handle rename. Listed in schema alongside the handle. */
  youtubeChannel: 'https://www.youtube.com/channel/UCpjIEnyEpoeLPr8yNJKNHZg',
  // TODO(Deepak): paste the full Medium profile URL.
  medium: '',
  /**
   * Headshot in public/ (the same photo as LinkedIn). Square, at least 800×800.
   * Until the file exists, the About page shows no photo and schema uses the OG image.
   */
  headshot: '/deepak-kushwaha.jpg',
} as const

/** Profiles that confirm this site's identity. Each is linked with rel="me". */
export const PROFILES = (
  [
    { name: 'LinkedIn', url: PERSON.linkedin },
    { name: 'YouTube', url: PERSON.youtube },
    { name: 'Medium', url: PERSON.medium },
    { name: 'GitHub', url: PERSON.github },
  ] as { name: string; url: string }[]
).filter((profile) => profile.url !== '')

/** Every URL that is the same person: the profiles plus permanent aliases. Used for sameAs and rel="me". */
export const IDENTITY_URLS = [...PROFILES.map((profile) => profile.url), ...(PERSON.youtube ? [PERSON.youtubeChannel] : [])]

/** The one descriptor used for Deepak's role wherever a short label is needed. */
export const DESCRIPTOR = `${PERSON.title} at ${PERSON.company} (${PERSON.companyAka})`

/** The master bio, word for word. Used on the About page and as the Person description. */
export const MASTER_BIO =
  'Deepak Kushwaha is AI Architect & CTO at Metis Labs B.V. (The Branding Club), a Netherlands-based company. He is based in Bengaluru and has built software for more than nine years, the last four and a half on AI systems in production: agents, knowledge graphs and RAG.'

const PHONE_E164 = '+919901549150'

export const CONTACT = {
  email: 'kdeepakkushwaha@gmail.com',
  phoneE164: PHONE_E164,
  phoneDisplay: '+91 99015 49150',
  whatsappNumber: PHONE_E164.replace('+', ''),
  responseTime: 'Reply within 24 hours',
} as const

export function mailtoHref(subject: string, body = ''): string {
  const params = [`subject=${encodeURIComponent(subject)}`]
  if (body) params.push(`body=${encodeURIComponent(body)}`)
  return `mailto:${CONTACT.email}?${params.join('&')}`
}

export function whatsappHref(text: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`
}

export const telHref = `tel:${CONTACT.phoneE164}`

/**
 * The one-sentence description of Deepak used everywhere a bio appears.
 * Keep it identical on LinkedIn, GitHub and other profiles: consistent
 * wording across sources is how search engines confirm one identity.
 */
export const ENTITY_STATEMENT =
  'Deepak Kushwaha is AI Architect & CTO at Metis Labs B.V. (The Branding Club), a Netherlands-based company. He is based in Bengaluru, India, and designs agentic and multi-agent systems, knowledge graphs and ontology-grounded RAG, and cost-governed LLM platforms.'

/** Search-engine ownership tokens. Paste the values from each console here. */
export const VERIFICATION = {
  google: '',
  bing: '',
}

/** Public key for IndexNow (Bing, and through it ChatGPT search). Served at /<key>.txt. */
export const INDEXNOW_KEY = '34d127ea773997b505da85b0557ea5a1'

export const NAV_LINKS = [
  { href: '/ai-architect', label: 'AI architect' },
  { href: '/services', label: 'Services' },
  { href: '/expertise', label: 'Expertise' },
  { href: '/work', label: 'Work' },
  { href: '/writing', label: 'Writing' },
  { href: '/about', label: 'About' },
] as const
