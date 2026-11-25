/**
 * Articles live in the repo: no CMS, no database, statically rendered.
 * Add a post by appending to POSTS. Body blocks are rendered by the blog page.
 */

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'quote'; text: string }

export type Post = {
  slug: string
  title: string
  description: string
  category: string
  publishedAt: string
  updatedAt: string
  readMinutes: number
  keywords: string[]
  relatedExpertise: string
  body: Block[]
}

export const POSTS: Post[] = [
  {
    slug: 'ontology-grounded-rag',
    title: 'Ontology-grounded RAG: why vector search alone stops improving',
    description:
      'Vector search finds text that resembles the question. An ontology and a knowledge graph find the facts that answer it. How the two fit together in a production RAG system.',
    category: 'Knowledge graphs',
    publishedAt: '2026-11-25',
    updatedAt: '2026-11-25',
    readMinutes: 6,
    keywords: ['ontology-grounded RAG', 'GraphRAG', 'knowledge graph RAG', 'hybrid retrieval'],
    relatedExpertise: 'knowledge-graphs-ontology',
    body: [
      { type: 'p', text: 'Most retrieval-augmented generation systems follow the same curve. The first version, built on chunked documents and a vector index, is impressive. Tuning chunk sizes and adding a re-ranker makes it better. Then quality flattens, and the remaining failures all look alike: the answer is plausible, partly right, and missing something the business considers obvious.' },
      { type: 'p', text: 'That plateau is not a model problem. It is a retrieval problem, and more specifically a problem of meaning. Embeddings capture what text is about. They do not capture how the things in your business relate to each other.' },
      { type: 'h2', text: 'What similarity cannot see' },
      { type: 'p', text: 'Ask a product assistant which orders are affected when a supplier changes a material. The answer depends on a chain: supplier to material, material to product variants, variants to open orders. No single passage contains that chain, so no amount of similarity search will return it. The system retrieves the passages that mention the supplier and writes a confident paragraph around them.' },
      { type: 'p', text: 'The same gap shows up with terminology. The warehouse, the finance team and the customer portal use different names for the same item. To an embedding model those are three loosely related strings. To the business they are one thing.' },
      { type: 'h2', text: 'Taxonomy, ontology, graph' },
      { type: 'p', text: 'Three layers fix this, and they are worth keeping distinct.' },
      { type: 'ul', items: [
        'A taxonomy is the agreed vocabulary: categories, attributes and the terms that are really synonyms.',
        'An ontology adds structure: which kinds of entities exist, which relationships are allowed between them and which rules they obey.',
        'A knowledge graph is the ontology populated with real data, where each product, customer and order is a node connected by real relationships.',
      ] },
      { type: 'p', text: 'The ontology is where most of the value is. It is a design exercise done with the people who run the business, and it forces decisions that were previously left vague. The graph engine underneath is a secondary choice. PostgreSQL carries many graphs comfortably, and a dedicated graph database earns its place when traversals get deep.' },
      { type: 'h2', text: 'Linking the graph to vector search' },
      { type: 'p', text: 'Graph and vectors are complements. In the knowledge layer I designed at Metis Labs, nodes carry embeddings, so a query can enter through semantic search, land on the right entities and then follow relationships outward. Retrieval becomes two steps: find where the question points, then collect what is connected to it.' },
      { type: 'p', text: 'The context handed to the model is then a set of facts with known relationships and known sources, which is what makes grounded, cited answers possible. When a user asks why the assistant said something, there is a path through the graph to show them.' },
      { type: 'h2', text: 'Running it on live data' },
      { type: 'p', text: 'A graph built from a one-off export is out of date within a week. The pipelines that populate the graph need to run against production systems and resolve entities as they arrive, so that one real-world thing stays one node. This is the unglamorous part of the work and the part that decides whether the system is still trusted in six months.' },
      { type: 'h2', text: 'When not to do this' },
      { type: 'p', text: 'If your questions are lookups in a modest set of documents, hybrid keyword and vector search is cheaper and good enough. An ontology pays for itself when answers depend on relationships, when terminology is inconsistent across systems, or when you have to explain how an answer was reached.' },
      { type: 'p', text: 'A reasonable test: collect twenty questions your current system answers badly. If most of them need facts from more than one record, the missing piece is structure, and a better model will not supply it.' },
    ],
  },
  {
    slug: 'intent-routing-before-llm',
    title: 'Route before you generate: intent classification as a cost control',
    description:
      'Most requests to an AI product do not need a large model. A small classifier in front of the LLM decides which ones do, and it is the cheapest cost control you can add.',
    category: 'LLMOps',
    publishedAt: '2026-11-25',
    updatedAt: '2026-11-25',
    readMinutes: 5,
    keywords: ['intent classification', 'LLM cost optimization', 'model routing', 'small language models'],
    relatedExpertise: 'llmops-cost-governance',
    body: [
      { type: 'p', text: 'The default architecture for an AI feature sends every request to the most capable model available. It is the fastest way to a working product and the fastest way to a bill that grows in step with usage.' },
      { type: 'p', text: 'Look at the traffic of almost any assistant and a pattern appears. A large share of requests are greetings, status checks, navigation questions and repeats of things asked an hour ago. They are being answered by a model built for multi-step reasoning.' },
      { type: 'h2', text: 'Classify first, with something small' },
      { type: 'p', text: 'Intent routing puts a decision in front of the model. Each request is embedded and passed to a small classifier that assigns it an intent. The important design choice is that this step does not use a large language model. An embedding model and a lightweight classifier answer in milliseconds, cost almost nothing per call and behave the same way every time.' },
      { type: 'p', text: 'Once the intent is known, the request goes where it belongs:' },
      { type: 'ul', items: [
        'Known questions with stable answers are served from a cache or a rule.',
        'Narrow, repetitive tasks such as extraction and classification go to a small language model.',
        'Requests that need reasoning over context go to a large model.',
        'Anything outside the product’s scope is declined before it costs anything.',
      ] },
      { type: 'h2', text: 'Small models, selected per workload' },
      { type: 'p', text: 'Routing is what makes small language models practical. A general assistant cannot run on a small model, but a well-defined task often can. The selection is made per workload, by measuring candidates against an evaluation set for that task, and a cheaper model is adopted only when it scores as well as the one it replaces.' },
      { type: 'p', text: 'At Metis Labs this is how the stack is run: intent routing ahead of LLM calls, open-weight small models served on our own GPUs for the workloads that suit them, and a LiteLLM gateway in front of everything so that budgets, fallbacks and attribution are enforced in one place.' },
      { type: 'h2', text: 'What it takes to do it properly' },
      { type: 'ul', items: [
        'Labelled examples from real traffic. A few hundred per intent is enough to start.',
        'A fallback path: when the classifier is unsure, send the request to the large model.',
        'Evaluation on both sides, covering router accuracy and the answer quality of every route.',
        'Attribution, so spend is visible by feature and tenant.',
      ] },
      { type: 'h2', text: 'Start with measurement' },
      { type: 'p', text: 'Before building anything, sample a week of requests and label them by what they needed. The share that did not need a large model is the size of the opportunity. If it is small, routing is not your problem and context size or caching probably is. If it is large, a router is a few days of work that pays back every month afterwards.' },
    ],
  },
  {
    slug: 'agentic-sdlc-pipeline',
    title: 'Inside an agentic SDLC: from ticket to validated feature',
    description:
      'How an agentic software delivery pipeline is structured, where humans stay in the loop, and what it takes for agent-built features to pass client validation.',
    category: 'AI-native engineering',
    publishedAt: '2026-11-25',
    updatedAt: '2026-11-25',
    readMinutes: 6,
    keywords: ['agentic SDLC', 'AI software delivery', 'Claude Code subagents', 'ticket to PR automation'],
    relatedExpertise: 'agentic-sdlc',
    body: [
      { type: 'p', text: 'Giving every developer an AI assistant makes individuals faster and leaves the delivery process unchanged. Work still queues at specification, at review and at QA. The larger gain comes from treating delivery as a pipeline and asking which stages an agent can own.' },
      { type: 'p', text: 'Metis Engine, the pipeline I built at Metis Labs, runs five stages: ticket, spec, agent build, generated QA and a validation agent. Between 92 and 95 percent of the features it builds pass client validation, and delivery is four to five times faster than before. The structure matters more than any single tool in it.' },
      { type: 'h2', text: 'Stage one: the spec is the product' },
      { type: 'p', text: 'An agent builds what it is told. Vague tickets produce confident, wrong software. The first agent in the pipeline turns a ticket into a specification: the behaviour, the acceptance criteria, the edge cases and the parts of the system that may be touched. A person approves that document. It is the cheapest point at which to catch a misunderstanding.' },
      { type: 'h2', text: 'Stage two: building inside a constitution' },
      { type: 'p', text: 'The build agent works within an engineering constitution, a written set of rules for architecture boundaries, testing and the definition of done. It is the same document human engineers follow. Specialised subagents handle distinct concerns, each with its own context, which keeps prompts small and failures easy to trace.' },
      { type: 'h2', text: 'Stage three: QA generated from the spec' },
      { type: 'p', text: 'Tests are generated from the specification, not from the implementation. That distinction is the point. Tests written from the code confirm what the code does. Tests written from the spec confirm what was asked for.' },
      { type: 'h2', text: 'Stage four: an independent validator' },
      { type: 'p', text: 'A separate validation agent checks the result against the acceptance criteria. It did not write the code and does not share the builder’s context, so it has no stake in the build being right. Work that fails goes back to the build stage with the reasons attached. Only work that passes reaches a human reviewer.' },
      { type: 'h2', text: 'Where people stay' },
      { type: 'ul', items: [
        'Approving the spec before anything is built.',
        'Owning the constitution and the architecture.',
        'Reviewing merges, with attention on design and risk.',
        'Deciding what is worth building at all.',
      ] },
      { type: 'h2', text: 'What to measure' },
      { type: 'p', text: 'Lines of code and pull-request counts go up with any AI tooling and say little. The measures that matter are the pass rate at client validation and the lead time from ticket to accepted feature. If the first is high and the second is falling, the pipeline is working.' },
      { type: 'h2', text: 'What this changes for small projects' },
      { type: 'p', text: 'A pipeline like this changes the economics of small software. When specification, build and QA take days, a first version of a web or mobile product can be priced for a founder’s budget and still be reviewed by an experienced architect. That is the basis for the fixed-price builds I offer.' },
    ],
  },
]

/**
 * Posts from the previous site (deepakkushwaha.tech). Each old URL redirects
 * permanently to the closest current page so no inbound link or index entry
 * lands on a 404.
 */
export const LEGACY_POST_REDIRECTS: Record<string, string> = {
  'llm-observability-eval-pipelines': '/expertise/llmops-cost-governance',
  'django-fastapi-ai-backends': '/expertise/ai-agents',
  'vector-database-comparison-2025': '/expertise/rag-systems',
  'multi-agent-systems-langgraph': '/expertise/ai-agents',
  'building-rag-pipelines-at-scale': '/expertise/rag-systems',
  'ai-native-product-architecture': '/expertise/agentic-sdlc',
  'engineering-leadership-remote-india': '/about',
  'langchain-vs-llamaindex-2025': '/expertise/rag-systems',
  'kubernetes-for-ml-workloads': '/expertise/llmops-cost-governance',
  'mock-interview-system-design-guide': '/mock-interview',
}

export function getPost(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug)
}
