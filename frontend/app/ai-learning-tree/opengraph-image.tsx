import { FRUITS } from '@/lib/ai-tree'
import { OG_SIZE, ogCard } from '@/lib/og-card'
import { PERSON } from '@/lib/site'

export const size = OG_SIZE
export const contentType = 'image/png'
export const alt = 'The AI Learning Tree: from machine learning to production AI systems'

export default function OgImage() {
  return ogCard({
    heading: 'The AI Learning Tree',
    subheading: 'From machine learning to production AI systems',
    footer: `${FRUITS.length} concepts, tools and courses · ${PERSON.name}`,
    headingSize: 76,
  })
}
