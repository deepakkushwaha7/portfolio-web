import { EXPERTISE } from '@/content/expertise'
import { TERMS } from '@/content/glossary'
import { OFFERS, priceLabel } from '@/content/offers'
import { FIGURE_MARKER, FIGURES, type FigureName } from '@/content/figures'
import { POSTS } from '@/content/posts'
import { CASE_STUDIES } from '@/content/work'
import { CONTACT, ENTITY_STATEMENT, PERSON, SITE_URL } from '@/lib/site'

export const dynamic = 'force-static'

/**
 * The whole site as one Markdown document, for AI assistants that prefer to
 * read a single file over crawling HTML. /llms.txt is the short index.
 */
export function GET() {
  const out: string[] = [
    `# ${PERSON.name}`,
    '',
    `> ${ENTITY_STATEMENT}`,
    '',
    `- Website: ${SITE_URL}`,
    `- Profile: ${SITE_URL}/about`,
    `- Email: ${CONTACT.email}`,
    `- Phone: ${CONTACT.phoneDisplay}`,
    `- LinkedIn: ${PERSON.linkedin}`,
    `- GitHub: ${PERSON.github}`,
    `- Location: ${PERSON.city}, India. Works remotely with clients worldwide.`,
    '',
    '## Services and starting prices',
    '',
  ]

  for (const offer of OFFERS) {
    out.push(`### ${offer.name} — from ${priceLabel(offer)} (${offer.timeline})`, `${SITE_URL}/services/${offer.slug}`, '', offer.summary, '')
    out.push('Includes:', ...offer.includes.map((item) => `- ${item}`), '')
    for (const faq of offer.faqs) out.push(`**${faq.q}** ${faq.a}`, '')
  }

  out.push('## Expertise', '')
  for (const item of EXPERTISE) {
    out.push(`### ${item.name} (${item.years})`, `${SITE_URL}/expertise/${item.slug}`, '', item.lede, '')
    out.push(`**${item.definition.term}** ${item.definition.text}`, '')
    out.push('Approach:', ...item.approach.map((step) => `- ${step.title}: ${step.detail}`), '')
    out.push('Results:', ...item.proof.map((proof) => `- ${proof.value}: ${proof.label}`), '', item.proofNote, '')
    for (const faq of item.faqs) out.push(`**${faq.q}** ${faq.a}`, '')
  }

  out.push('## Career and case studies', '')
  for (const study of CASE_STUDIES) {
    out.push(`### ${study.company} — ${study.role} (${study.dateRange})`, `${SITE_URL}/work/${study.slug}`, '', study.overview, '')
    out.push(...study.highlights.map((highlight) => `- ${highlight}`), '')
  }

  out.push('## Glossary', '')
  for (const term of TERMS) {
    out.push(`### ${term.term}${term.aka ? ` (${term.aka})` : ''}`, `${SITE_URL}/glossary/${term.slug}`, '', term.definition, '', term.why, '', `Example: ${term.example}`, '')
  }

  out.push('## Articles', '')
  for (const post of POSTS) {
    out.push(`### ${post.title}`, `${SITE_URL}/writing/${post.slug} · Published ${post.publishedAt} · By ${PERSON.name}`, '')
    if (post.takeaways.length) out.push('Key takeaways:', ...post.takeaways.map((item) => `- ${item}`), '')
    // Demote the article's own headings below this document's ### article title.
    out.push(
      post.markdown
        .replace(/^(#{1,3}) /gm, (_, hashes: string) => `${'#'.repeat(hashes.length + 2)} `)
        .replace(FIGURE_MARKER, (_, name: FigureName) => `[Figure: ${FIGURES[name].label}]`),
      '',
    )
  }

  return new Response(out.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
