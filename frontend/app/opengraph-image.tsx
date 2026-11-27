import { OG_SIZE, ogCard } from '@/lib/og-card'
import { PERSON } from '@/lib/site'

export const size = OG_SIZE
export const contentType = 'image/png'
export const alt = 'Deepak Kushwaha — AI Architect & CTO at Metis Labs B.V. (The Branding Club)'

export default function OgImage() {
  return ogCard({
    heading: 'Deepak Kushwaha',
    // Non-breaking spaces keep the company name on one line.
    subheading: `${PERSON.title} at ${`${PERSON.company} (${PERSON.companyAka})`.replace(/ /g, '\u00a0')}`,
    footer: 'AI agents · Knowledge graphs · Ontology · RAG · LLMOps · MVP builds',
  })
}
