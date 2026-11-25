/**
 * Articles live in the repo: no CMS, no database, statically rendered.
 * Add a post by appending to POSTS. Body blocks are rendered by the blog page.
 */

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'table'; headers: string[]; rows: string[][] }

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
  /** Shown at the top of the article; written to stand alone when quoted. */
  takeaways: string[]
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
    takeaways: [
      'Vector search retrieves text that resembles a question; it cannot follow relationships between records.',
      'An ontology defines the entities and relationships of a domain, and a knowledge graph fills that model with real data.',
      'Linking graph nodes to embeddings lets retrieval start with semantic search and continue by traversal.',
      'Use ontology-grounded RAG when answers span several records or must be explained; use hybrid search for simple lookups.',
    ],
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
    takeaways: [
      'A large share of requests to most AI products do not need a large model.',
      'Intent routing classifies each request with an embedding model and a small classifier before any LLM call.',
      'Known intents go to a cache, a rule or a small language model; only reasoning-heavy requests reach a large model.',
      'Measure first: label a week of traffic to see how much of it could be routed away.',
    ],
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
    takeaways: [
      'An agentic SDLC assigns the stages between a ticket and a validated feature to AI agents.',
      'Metis Engine runs five stages: ticket, spec, agent build, generated QA and a validation agent.',
      '92–95% of the features it builds pass client validation, and delivery is 4–5× faster.',
      'Tests are generated from the specification, and an independent agent validates the result before human review.',
    ],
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
  {
    slug: 'ontology-vs-taxonomy-vs-knowledge-graph',
    title: 'Ontology vs taxonomy vs knowledge graph: what each one is and when you need it',
    description:
      'A taxonomy names and groups things, an ontology defines how they relate, and a knowledge graph stores the real data in that shape. A plain comparison with examples.',
    category: 'Knowledge graphs',
    publishedAt: '2026-11-25',
    updatedAt: '2026-11-25',
    readMinutes: 5,
    keywords: ['ontology vs taxonomy', 'ontology vs knowledge graph', 'taxonomy vs knowledge graph', 'what is an ontology', 'what is a knowledge graph'],
    relatedExpertise: 'knowledge-graphs-ontology',
    takeaways: [
      'A taxonomy is a hierarchy of categories with an agreed vocabulary.',
      'An ontology adds entity types, the relationships allowed between them and the rules they follow.',
      'A knowledge graph is an ontology populated with real data: actual products, customers and orders as connected nodes.',
      'Build them in that order. Most of the value, and most of the difficulty, is in the ontology.',
    ],
    body: [
      { type: 'p', text: 'The three terms are often used as if they meant the same thing. They are layers, each built on the one before, and knowing which layer you are missing saves a lot of wasted work.' },
      { type: 'h2', text: 'The short version' },
      { type: 'table', headers: ['', 'Taxonomy', 'Ontology', 'Knowledge graph'], rows: [
        ['What it is', 'A hierarchy of categories', 'A model of entity types, relationships and rules', 'Real data stored as connected entities'],
        ['Question it answers', 'What is this called and where does it belong?', 'What kinds of things exist and how can they relate?', 'What is connected to this specific thing?'],
        ['Example', 'Footwear › Running › Trail shoes', 'A Supplier provides a Material; a Material is used in a Product', 'Supplier 118 provides recycled mesh, used in 14 products on 320 open orders'],
        ['Typical form', 'A tree or a controlled vocabulary', 'A schema with classes, properties and constraints', 'Nodes and edges in a graph or relational store'],
        ['Who builds it', 'Domain experts and content teams', 'Domain experts with a data architect', 'Data engineers, from live systems'],
      ] },
      { type: 'h2', text: 'Taxonomy: agreeing on the words' },
      { type: 'p', text: 'A taxonomy is a classification. It organises concepts into categories and subcategories and settles which terms are synonyms. It answers where something belongs and what it is called, and nothing more. A taxonomy cannot tell you that a supplier provides a material, because it has no notion of relationships other than “is a kind of”.' },
      { type: 'p', text: 'Even so, a taxonomy removes a surprising amount of confusion. When the warehouse, the finance system and the website use three names for one item, an agreed vocabulary is the first fix.' },
      { type: 'h2', text: 'Ontology: defining how things relate' },
      { type: 'p', text: 'An ontology is a formal model of a domain. It defines the types of entities, their properties, the relationships allowed between them and the constraints those relationships obey. Where a taxonomy has one kind of link, an ontology has as many as the business needs: provides, contains, is certified for, replaces, was ordered by.' },
      { type: 'p', text: 'Designing an ontology is mostly a conversation with the people who run the business. It forces decisions that were previously left vague, such as whether a product and its colour variant are one thing or two.' },
      { type: 'h2', text: 'Knowledge graph: the model filled with data' },
      { type: 'p', text: 'A knowledge graph is what you get when the ontology is populated. Each real product, customer and order becomes a node, and each real relationship becomes an edge. The ontology is the blueprint and the graph is the building.' },
      { type: 'p', text: 'A graph needs pipelines that load it from production systems and resolve entities, so that one real-world thing is one node. Without that it goes stale or fills with duplicates.' },
      { type: 'h2', text: 'Which one do you need?' },
      { type: 'ul', items: [
        'Inconsistent naming and categories across systems: start with a taxonomy.',
        'AI answers that miss related facts, or questions that span several records: you need an ontology and a graph.',
        'A requirement to explain how an answer was reached: a knowledge graph gives you the path.',
        'Simple lookups in a small set of documents: none of these. Hybrid search is enough.',
      ] },
      { type: 'h2', text: 'How they fit into AI systems' },
      { type: 'p', text: 'In retrieval-augmented generation the graph is linked to vector search. A query enters through semantic search, lands on the right entities and follows relationships outward. The model then answers from connected, sourced facts. This is ontology-grounded RAG, and it is the approach I used for the AI knowledge layer at Metis Labs.' },
    ],
  },
  {
    slug: 'knowledge-graph-vs-vector-database',
    title: 'Knowledge graph vs vector database: which one your AI system needs',
    description:
      'Vector databases find text by meaning. Knowledge graphs find facts by relationship. How they differ, where each one fails and why production systems usually combine them.',
    category: 'Knowledge graphs',
    publishedAt: '2026-11-25',
    updatedAt: '2026-11-25',
    readMinutes: 5,
    keywords: ['knowledge graph vs vector database', 'GraphRAG vs vector RAG', 'vector database limitations', 'graph database for RAG'],
    relatedExpertise: 'knowledge-graphs-ontology',
    takeaways: [
      'A vector database retrieves passages that are semantically similar to a query.',
      'A knowledge graph retrieves facts by following explicit relationships between entities.',
      'Vector search fails on multi-hop questions and exact identifiers; graphs fail on unstructured text with no modelled entities.',
      'Most production systems use both: vectors to find the entry point, the graph to gather what is connected.',
    ],
    body: [
      { type: 'p', text: 'This is usually framed as a choice. In practice the two solve different problems, and the useful question is which failures you are seeing today.' },
      { type: 'h2', text: 'Side by side' },
      { type: 'table', headers: ['', 'Vector database', 'Knowledge graph'], rows: [
        ['Stores', 'Embeddings of text chunks', 'Entities and the relationships between them'],
        ['Finds things by', 'Semantic similarity', 'Traversing relationships'],
        ['Strong at', 'Fuzzy questions over unstructured text', 'Multi-hop questions, completeness, explanation'],
        ['Weak at', 'Exact identifiers, relationships, combining records', 'Free text that has not been modelled'],
        ['Setup effort', 'Low: chunk, embed, index', 'Higher: ontology, pipelines, entity resolution'],
        ['Answers “why?”', 'Only by showing similar passages', 'By showing the path through the graph'],
      ] },
      { type: 'h2', text: 'Where vector search runs out' },
      { type: 'p', text: 'Embeddings capture what a passage is about. They do not capture how the things in it relate to things elsewhere. A question such as “which open orders are affected by this supplier change” depends on a chain of records, and no single passage contains the chain. The system returns text that mentions the supplier and the model writes a confident, incomplete answer.' },
      { type: 'p', text: 'Exact identifiers are the other weak spot. Part numbers, error codes and names are poorly served by similarity alone, which is why production retrieval adds keyword search alongside vectors.' },
      { type: 'h2', text: 'Where a graph runs out' },
      { type: 'p', text: 'A knowledge graph only knows what has been modelled and loaded. Long documents, emails and call notes do not arrive as tidy entities. A graph also costs more to build: someone has to design the ontology, write the pipelines and resolve duplicates.' },
      { type: 'h2', text: 'Using both' },
      { type: 'p', text: 'The combination is straightforward. Graph nodes carry embeddings. A query is embedded and matched against them to find where the question points, and the system then follows relationships from those nodes to collect the connected facts. Unstructured passages stay in the vector index and are attached to the entities they describe.' },
      { type: 'p', text: 'You do not always need a dedicated graph database for this. PostgreSQL with pgvector can hold embeddings and a graph of moderate depth in one service. A dedicated graph engine such as Neo4j earns its cost when traversals get deep or graph algorithms are needed.' },
      { type: 'h2', text: 'How to decide' },
      { type: 'ul', items: [
        'Questions are lookups in documents: a vector index with keyword search is enough.',
        'Answers are plausible but miss related facts: add a graph.',
        'Users ask about everything connected to an entity: add a graph.',
        'You must show how an answer was derived: add a graph.',
        'The document set is small and stable: do not build either beyond basic hybrid search.',
      ] },
      { type: 'p', text: 'A quick test is to collect twenty questions your system answers badly and count how many need facts from more than one record. If it is most of them, the missing piece is structure.' },
    ],
  },
  {
    slug: 'what-does-an-ai-architect-do',
    title: 'What does an AI architect do, and when should you hire one?',
    description:
      'An AI architect designs how AI systems are built and run: data, retrieval, agents, evaluation and cost. What the role covers, how it differs from an ML engineer, and the signs you need one.',
    category: 'AI architecture',
    publishedAt: '2026-11-25',
    updatedAt: '2026-11-25',
    readMinutes: 5,
    keywords: ['what does an AI architect do', 'AI architect role', 'hire AI architect', 'AI architect vs ML engineer', 'fractional AI architect'],
    relatedExpertise: 'ai-agents',
    takeaways: [
      'An AI architect designs the whole system around the model: data, retrieval, agents, evaluation, security and cost.',
      'The role is about decisions and trade-offs, backed by enough hands-on work to know what holds up in production.',
      'Hire one when a prototype will not become reliable, when AI spend is unpredictable, or before a large build begins.',
      'Many companies need the role part-time: a fractional AI architect for a few hours a week.',
    ],
    body: [
      { type: 'p', text: 'The model is the smallest part of most AI products. What decides whether the product works is everything around it: where the knowledge comes from, how it is retrieved, what the system is allowed to do, how quality is measured and what each request costs. Designing that is the job of an AI architect.' },
      { type: 'h2', text: 'What the role covers' },
      { type: 'ul', items: [
        'Knowledge and data: how the business’s information is structured, including taxonomy, ontology and knowledge graphs.',
        'Retrieval: how the right facts reach the model, with hybrid search, grounding and citations.',
        'Agents: what the system may do on its own, which tools it uses and where a person approves.',
        'Evaluation: how quality is measured and what blocks a release.',
        'Cost: model selection, routing, caching and budgets, so spend is predictable.',
        'Security and compliance: data handling, access control and regulation such as GDPR and the EU AI Act.',
      ] },
      { type: 'h2', text: 'How it differs from nearby roles' },
      { type: 'table', headers: ['Role', 'Main question', 'Typical output'], rows: [
        ['AI architect', 'How should the whole system be built and run?', 'Architecture, standards, evaluation and cost design'],
        ['ML engineer', 'How do we train, tune or serve this model?', 'Models, training and inference pipelines'],
        ['AI engineer', 'How do we build this feature with existing models?', 'Working application code'],
        ['Data scientist', 'What does the data tell us?', 'Analyses, experiments, predictive models'],
      ] },
      { type: 'h2', text: 'Signs you need one' },
      { type: 'ul', items: [
        'The demo impressed everyone and the production version keeps failing in ways nobody can measure.',
        'Answer quality improved for a while and then stopped.',
        'The monthly model bill grows with usage and nobody can attribute it.',
        'Agents are taking actions in real systems without approval steps or an audit trail.',
        'You are about to commit a team and a budget to an AI build and want the design checked first.',
      ] },
      { type: 'h2', text: 'Full-time or fractional' },
      { type: 'p', text: 'A company whose product is AI needs this role full-time. A company adding AI to an existing product often does not. The architectural decisions are concentrated at the start and at each major change, and a few hours a week of senior judgment is enough between those points. That is the case for a fractional AI architect.' },
      { type: 'h2', text: 'What to look for' },
      { type: 'ul', items: [
        'Systems they have run in production, with numbers.',
        'An evaluation-first habit: they ask how you will know it works before discussing models.',
        'Attention to cost from the first conversation.',
        'Still hands-on. Architecture without recent building experience goes out of date quickly in this field.',
      ] },
      { type: 'p', text: 'I work as an AI architect and CTO, and take on a small number of outside engagements. The service pages on this site describe how those work and what they cost.' },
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
