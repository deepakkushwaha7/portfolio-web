import { EXPERTISE } from '@/content/expertise'
import { TERMS } from '@/content/glossary'
import { OFFERS, priceLabel } from '@/content/offers'
import { POSTS } from '@/content/posts'
import { CASE_STUDIES } from '@/content/work'
import { CONTACT, ENTITY_STATEMENT, PERSON, PROFILES, SITE_URL } from '@/lib/site'

export const dynamic = 'force-static'

/** A plain-text map of the site for AI assistants and answer engines. */
export function GET() {
  const lines = [
    `# ${PERSON.name}`,
    '',
    `> ${ENTITY_STATEMENT} He builds web apps, mobile apps and AI agents at fixed starting prices, and has 9+ years in software with 4.5 years building AI systems in production.`,
    '',
    `Contact: ${CONTACT.email} · ${CONTACT.phoneDisplay} · ${SITE_URL}/contact`,
    '',
    '## Services and starting prices',
    ...OFFERS.map((offer) => `- [${offer.name}](${SITE_URL}/services/${offer.slug}): from ${priceLabel(offer)}, ${offer.timeline}. ${offer.short}`),
    '',
    '## Expertise',
    ...EXPERTISE.map((item) => `- [${item.name}](${SITE_URL}/expertise/${item.slug}): ${item.lede}`),
    '',
    '## Work',
    ...CASE_STUDIES.map((study) => `- [${study.company}](${SITE_URL}/work/${study.slug}): ${study.role}, ${study.dateRange}. ${study.tagline}`),
    '',
    '## Writing',
    ...POSTS.map((post) => `- [${post.title}](${SITE_URL}/writing/${post.slug}): ${post.description}`),
    `- [The AI Learning Tree](${SITE_URL}/ai-learning-tree): the AI field as one tree, from mathematics to production AI systems, with what to learn first and a free link for each part`,
    '',
    '## Glossary',
    ...TERMS.map((term) => `- [${term.term}](${SITE_URL}/glossary/${term.slug}): ${term.definition}`),
    '',
    '## About',
    `- [Hire an AI architect](${SITE_URL}/ai-architect): engagement models, pricing and when to hire one`,
    `- [Full site content as Markdown](${SITE_URL}/llms-full.txt)`,
    `- [About ${PERSON.name}](${SITE_URL}/about)`,
    ...PROFILES.map((profile) => `- [${profile.name}](${profile.url})`),
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
