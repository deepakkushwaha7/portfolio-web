import { EXPERTISE } from '@/content/expertise'
import { OFFERS, priceLabel } from '@/content/offers'
import { POSTS } from '@/content/posts'
import { CASE_STUDIES } from '@/content/work'
import { CONTACT, PERSON, SITE_URL } from '@/lib/site'

export const dynamic = 'force-static'

/** A plain-text map of the site for AI assistants and answer engines. */
export function GET() {
  const lines = [
    `# ${PERSON.name}`,
    '',
    `> AI architect and CTO based in ${PERSON.city}, India, working with clients worldwide. Designs agentic and multi-agent systems, knowledge graphs and ontology-grounded RAG, and cost-governed LLM platforms. Builds web apps, mobile apps and AI agents at fixed starting prices. Chief Technology Officer at Metis Labs B.V. (Netherlands). 9+ years in software, 4.5 years building AI systems in production.`,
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
    ...POSTS.map((post) => `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.description}`),
    '',
    '## About',
    `- [About ${PERSON.name}](${SITE_URL}/about)`,
    `- [LinkedIn](${PERSON.linkedin})`,
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
