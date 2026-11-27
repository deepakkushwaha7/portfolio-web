import type { Metadata } from 'next'
import Link from 'next/link'

import AiTreeExplorer from '@/components/AiTreeExplorer'
import { AiTreeIconSprite } from '@/components/AiTreeIconSprite'
import { Crumbs, JsonLd } from '@/components/Chrome'
import { TREE_UPDATED } from '@/content/ai-learning-tree.data'
import { FLAT, FRUITS, MAIN_BRANCHES } from '@/lib/ai-tree'
import { PERSON_ID, breadcrumbSchema, buildMetadata, itemListSchema } from '@/lib/seo'
import { SITE_URL, mailtoHref } from '@/lib/site'

const PATH = '/ai-learning-tree'
const TITLE = 'The AI Learning Tree: from machine learning to production AI systems'
const DESCRIPTION = `An interactive 3D map of the AI field, from mathematics and machine learning to LLMs, RAG, agents and LLMOps. ${FLAT.length} nodes, each with what it is, what to learn first and the best free link.`

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
  image: `${PATH}/opengraph-image`,
  keywords: [
    'AI learning roadmap',
    'machine learning roadmap',
    'how to learn AI',
    'LLM learning path',
    'AI engineer roadmap',
    'RAG, agents and LLMOps',
  ],
})

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

const learningResource = {
  '@context': 'https://schema.org',
  '@type': 'LearningResource',
  '@id': `${SITE_URL}${PATH}#resource`,
  name: TITLE,
  description: DESCRIPTION,
  url: `${SITE_URL}${PATH}`,
  image: `${SITE_URL}${PATH}/opengraph-image`,
  inLanguage: 'en',
  isAccessibleForFree: true,
  learningResourceType: 'Learning path',
  educationalLevel: 'Beginner to advanced',
  teaches: MAIN_BRANCHES.map((node) => node.name),
  dateModified: TREE_UPDATED,
  author: { '@id': PERSON_ID },
  publisher: { '@id': PERSON_ID },
}

export default function AiLearningTreePage() {
  const courses = FRUITS.filter((entry) => entry.node.kind === 'course').length
  const tools = FRUITS.filter((entry) => entry.node.kind === 'tool').length
  const concepts = FRUITS.length - courses - tools

  return (
    <>
      <JsonLd data={learningResource} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'AI Learning Tree', path: PATH }])} />
      <JsonLd
        data={itemListSchema(
          'Main branches of the AI Learning Tree',
          MAIN_BRANCHES.map((node) => ({ name: node.name, path: `${PATH}#${node.id}` })),
        )}
      />
      <AiTreeIconSprite />

      <section className="page-hero tree-hero">
        <div className="wrap">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'AI Learning Tree' }]} />
          <span className="eyebrow">A map of the whole field</span>
          <h1 className="h1">
            The AI Learning <em>Tree</em>
          </h1>
          <p className="lede">
            The whole AI field as one tree, from mathematics to production AI systems. The roots are foundations, the trunk is machine learning,
            and every concept, tool and course is a fruit on its branch. Read it from the bottom up.
          </p>
          <p className="hero-meta">
            <span>
              {concepts} concepts · {tools} tools · {courses} courses
            </span>
            <span>
              Last updated <time dateTime={TREE_UPDATED}>{formatDate(TREE_UPDATED)}</time>
            </span>
            <span>
              <a href={mailtoHref('AI Learning Tree: suggest a node', 'Node name:\nWhere it belongs on the tree:\nBest free link:\n')}>Suggest a node</a>
            </span>
          </p>
        </div>
      </section>

      <AiTreeExplorer />

      <section className="section tight">
        <div className="wrap">
          <p className="tree-note">
            Tool logos are from Simple Icons (CC0) and other icons from Lucide (ISC). Every link was checked on {formatDate(TREE_UPDATED)}. For how
            these parts fit together in one system, read{' '}
            <Link href="/writing/ai-system-design-for-developers">AI system design for developers</Link>.
          </p>
        </div>
      </section>
    </>
  )
}
