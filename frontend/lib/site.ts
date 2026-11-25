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
  company: 'Metis Labs',
  companyUrl: 'https://metislabs.eu',
  city: 'Bengaluru',
  region: 'Karnataka',
  country: 'IN',
  linkedin: 'https://www.linkedin.com/in/deepak8896484842',
  github: 'https://github.com/deepakkushwaha7',
} as const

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
  'Deepak Kushwaha is an AI architect and the Chief Technology Officer of Metis Labs B.V., based in Bengaluru, India. He designs agentic and multi-agent systems, knowledge graphs and ontology-grounded RAG, and cost-governed LLM platforms.'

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
  { href: '/blog', label: 'Writing' },
  { href: '/about', label: 'About' },
] as const
