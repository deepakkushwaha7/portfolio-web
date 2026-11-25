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

export const NAV_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/expertise', label: 'Expertise' },
  { href: '/work', label: 'Work' },
  { href: '/blog', label: 'Writing' },
  { href: '/about', label: 'About' },
] as const
