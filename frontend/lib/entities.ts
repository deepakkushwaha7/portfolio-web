/**
 * Well-known concepts this site is about, linked to their Wikipedia entries.
 *
 * Structured data uses these as `sameAs` targets so search engines can connect
 * Deepak, his pages and his articles to entities they already hold in their
 * knowledge graphs, instead of treating the topics as plain strings.
 */

const wiki = (title: string) => `https://en.wikipedia.org/wiki/${title}`

export const ENTITIES = {
  ai: { name: 'Artificial intelligence', sameAs: wiki('Artificial_intelligence') },
  llm: { name: 'Large language model', sameAs: wiki('Large_language_model') },
  agent: { name: 'Intelligent agent', sameAs: wiki('Intelligent_agent') },
  multiAgent: { name: 'Multi-agent system', sameAs: wiki('Multi-agent_system') },
  knowledgeGraph: { name: 'Knowledge graph', sameAs: wiki('Knowledge_graph') },
  ontology: { name: 'Ontology (information science)', sameAs: wiki('Ontology_(information_science)') },
  taxonomy: { name: 'Taxonomy', sameAs: wiki('Taxonomy') },
  rag: { name: 'Retrieval-augmented generation', sameAs: wiki('Retrieval-augmented_generation') },
  vectorDatabase: { name: 'Vector database', sameAs: wiki('Vector_database') },
  semanticSearch: { name: 'Semantic search', sameAs: wiki('Semantic_search') },
  entityResolution: { name: 'Record linkage', sameAs: wiki('Record_linkage') },
  mcp: { name: 'Model Context Protocol', sameAs: wiki('Model_Context_Protocol') },
  humanInTheLoop: { name: 'Human-in-the-loop', sameAs: wiki('Human-in-the-loop') },
  softwareArchitecture: { name: 'Software architecture', sameAs: wiki('Software_architecture') },
  softwareDevelopment: { name: 'Software development process', sameAs: wiki('Software_development_process') },
  saas: { name: 'Software as a service', sameAs: wiki('Software_as_a_service') },
  cto: { name: 'Chief technology officer', sameAs: wiki('Chief_technology_officer') },
} as const

export type EntityKey = keyof typeof ENTITIES

export function thing(key: EntityKey) {
  return { '@type': 'Thing', name: ENTITIES[key].name, sameAs: ENTITIES[key].sameAs }
}

export function things(keys: readonly EntityKey[]) {
  return keys.map(thing)
}

/** Which entities each expertise area, and everything filed under it, is about. */
export const EXPERTISE_ENTITIES: Record<string, EntityKey[]> = {
  'ai-agents': ['agent', 'multiAgent', 'llm', 'mcp'],
  'knowledge-graphs-ontology': ['knowledgeGraph', 'ontology', 'taxonomy', 'rag'],
  'rag-systems': ['rag', 'semanticSearch', 'vectorDatabase', 'llm'],
  'llmops-cost-governance': ['llm', 'ai', 'softwareArchitecture'],
  'agentic-sdlc': ['softwareDevelopment', 'agent', 'multiAgent'],
}

/** Glossary terms that correspond directly to a known entity. */
export const TERM_ENTITIES: Record<string, EntityKey> = {
  ontology: 'ontology',
  'knowledge-graph': 'knowledgeGraph',
  taxonomy: 'taxonomy',
  'retrieval-augmented-generation': 'rag',
  'hybrid-search': 'semanticSearch',
  'entity-resolution': 'entityResolution',
  'agentic-ai': 'agent',
  'multi-agent-system': 'multiAgent',
  'model-context-protocol': 'mcp',
  'human-in-the-loop': 'humanInTheLoop',
}
