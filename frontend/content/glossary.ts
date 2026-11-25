/**
 * Glossary of the terms Deepak works with. Each entry opens with a
 * self-contained definition so search engines and AI assistants can quote it
 * without the surrounding page.
 */

export type Term = {
  slug: string
  term: string
  aka?: string
  definition: string
  why: string
  example: string
  related: string[]
  expertise: string
}

export const GLOSSARY_UPDATED = '2026-11-25'

export const TERMS: Term[] = [
  {
    slug: 'ontology',
    term: 'Ontology',
    definition:
      'An ontology is a formal model of a domain that defines the types of things that exist in it, the properties they have, the relationships allowed between them and the rules those relationships follow.',
    why: 'An ontology gives software, and AI systems in particular, a shared and explicit understanding of what the business means by its own terms. It is what allows an AI system to follow a chain of relationships to an answer, and to explain how it got there.',
    example:
      'In an order-management ontology, a Supplier provides a Material, a Material is used in a Product Variant, and a Product Variant appears on an Order. With that model a system can answer which orders are affected when a supplier changes a material.',
    related: ['taxonomy', 'knowledge-graph', 'ontology-grounded-rag', 'entity-resolution'],
    expertise: 'knowledge-graphs-ontology',
  },
  {
    slug: 'knowledge-graph',
    term: 'Knowledge graph',
    definition:
      'A knowledge graph is a data structure that stores real-world entities as nodes and the relationships between them as edges, usually organised by an ontology that defines which kinds of entities and relationships are valid.',
    why: 'Knowledge graphs make relationships a first-class part of the data, so questions that span several records can be answered by traversal. For AI systems they supply connected, verifiable facts that plain text search cannot assemble.',
    example:
      'A product knowledge graph links each product to its category, supplier, materials, certifications and open orders, so one query can return everything connected to a given supplier.',
    related: ['ontology', 'graphrag', 'entity-resolution', 'hybrid-search'],
    expertise: 'knowledge-graphs-ontology',
  },
  {
    slug: 'taxonomy',
    term: 'Taxonomy',
    definition:
      'A taxonomy is a hierarchical classification that organises the concepts of a domain into categories and subcategories using an agreed vocabulary.',
    why: 'A taxonomy is the first step toward a semantic layer. It settles what things are called and which terms are synonyms, which removes a large share of the inconsistency that makes AI answers unreliable.',
    example:
      'A product taxonomy places “trail running shoe” under Footwear, then Running, and records that “trainer” and “sneaker” refer to the same category.',
    related: ['ontology', 'knowledge-graph'],
    expertise: 'knowledge-graphs-ontology',
  },
  {
    slug: 'retrieval-augmented-generation',
    term: 'Retrieval-augmented generation',
    aka: 'RAG',
    definition:
      'Retrieval-augmented generation (RAG) is a technique in which a language model answers a question using information retrieved at query time from an external source, such as a document index or database, instead of relying only on what it learned in training.',
    why: 'RAG lets a model answer from private, current data and cite its sources, without retraining. The quality of a RAG system depends mostly on retrieval: if the right facts are not found, the model cannot use them.',
    example:
      'A support assistant retrieves the three most relevant passages from the product manuals, then writes an answer that quotes them and links to the source pages.',
    related: ['hybrid-search', 'graphrag', 'ontology-grounded-rag', 'llm-evaluation'],
    expertise: 'rag-systems',
  },
  {
    slug: 'graphrag',
    term: 'GraphRAG',
    definition:
      'GraphRAG is a form of retrieval-augmented generation that retrieves information from a knowledge graph, following relationships between entities, in addition to or instead of searching text by similarity.',
    why: 'GraphRAG answers questions that depend on relationships or on combining several records, which similarity search alone handles poorly. It also makes answers traceable, because each fact comes from a known node or edge.',
    example:
      'Asked which customers are exposed to a delayed component, a GraphRAG system starts at the component, follows edges to products and orders, and returns the affected customers with the path it took.',
    related: ['knowledge-graph', 'retrieval-augmented-generation', 'ontology-grounded-rag', 'hybrid-search'],
    expertise: 'knowledge-graphs-ontology',
  },
  {
    slug: 'ontology-grounded-rag',
    term: 'Ontology-grounded RAG',
    definition:
      'Ontology-grounded RAG is retrieval-augmented generation in which retrieval is guided by an explicit ontology of the domain, so the system fetches facts by following defined entities and relationships and combines them with vector search.',
    why: 'Grounding retrieval in an ontology produces answers that are complete, consistent in terminology and traceable to a source. It is the usual fix when a vector-only RAG system stops improving.',
    example:
      'A query first resolves “the blue variant” to a specific Product Variant node, then gathers its materials, supplier and open orders from the graph before the model writes the answer with citations.',
    related: ['ontology', 'graphrag', 'retrieval-augmented-generation', 'knowledge-graph'],
    expertise: 'knowledge-graphs-ontology',
  },
  {
    slug: 'hybrid-search',
    term: 'Hybrid search',
    definition:
      'Hybrid search combines keyword retrieval, typically BM25, with dense vector retrieval and merges the two result lists, so that both exact terms and semantic meaning are matched.',
    why: 'Keyword search finds exact strings such as part numbers and names that embeddings miss, while vector search finds passages that use different words for the same idea. Using both is the baseline for production RAG.',
    example:
      'A search for “error E-4012 on startup” uses BM25 to match the exact code and vector search to find passages about boot failures, then re-ranks the combined results.',
    related: ['retrieval-augmented-generation', 'graphrag'],
    expertise: 'rag-systems',
  },
  {
    slug: 'entity-resolution',
    term: 'Entity resolution',
    definition:
      'Entity resolution is the process of determining that different records refer to the same real-world thing and merging or linking them into a single entity.',
    why: 'Without entity resolution a knowledge graph fills with duplicates, and an AI system gives partial answers because the facts about one thing are split across several nodes.',
    example:
      '“ACME Ltd”, “Acme Limited” and customer ID 40112 in three systems are recognised as one company and represented by one node.',
    related: ['knowledge-graph', 'ontology'],
    expertise: 'knowledge-graphs-ontology',
  },
  {
    slug: 'agentic-ai',
    term: 'Agentic AI',
    definition:
      'Agentic AI refers to systems in which a language model decides the steps toward a goal: it plans, calls tools and APIs, evaluates its own results and continues until the task is complete or needs a person.',
    why: 'Agentic systems move AI from answering questions to carrying out work. They need guardrails, approval steps and evaluation, because the model takes actions and not only produces text.',
    example:
      'An agent receives a refund request, checks the order in the commerce system, verifies it against the refund policy, issues the refund below a set amount and escalates anything above it.',
    related: ['multi-agent-system', 'model-context-protocol', 'human-in-the-loop', 'llm-evaluation'],
    expertise: 'ai-agents',
  },
  {
    slug: 'multi-agent-system',
    term: 'Multi-agent system',
    definition:
      'A multi-agent system divides a task between several specialised AI agents, such as a planner, an executor and a validator, that each have their own instructions, context and tools and hand work to one another.',
    why: 'Splitting work between agents keeps each prompt small, makes failures easier to locate and lets cheaper models handle simpler stages. It suits work with distinct stages and different success criteria.',
    example:
      'In a software delivery pipeline one agent writes the specification, a second implements it, a third generates tests and a fourth validates the result against the acceptance criteria.',
    related: ['agentic-ai', 'agentic-sdlc', 'human-in-the-loop'],
    expertise: 'ai-agents',
  },
  {
    slug: 'model-context-protocol',
    term: 'Model Context Protocol',
    aka: 'MCP',
    definition:
      'The Model Context Protocol (MCP) is an open standard that defines how AI applications connect to external tools and data sources through a common interface.',
    why: 'MCP lets a tool be written once and used by any compatible agent or assistant. It also gives teams one place to control what an agent can access.',
    example:
      'A company exposes its ticketing system through an MCP server, and its coding agent and its support assistant both use the same server to read and update tickets.',
    related: ['agentic-ai', 'multi-agent-system'],
    expertise: 'ai-agents',
  },
  {
    slug: 'human-in-the-loop',
    term: 'Human-in-the-loop',
    definition:
      'Human-in-the-loop is a design pattern in which an AI system pauses at defined points for a person to review, approve or correct its work before it continues.',
    why: 'It places human judgment on the actions that are costly or irreversible while letting low-risk work run unattended, which is how agentic systems are made safe to deploy.',
    example:
      'An agent drafts and sends routine replies on its own but waits for approval before issuing a refund above a threshold or changing a customer contract.',
    related: ['agentic-ai', 'multi-agent-system'],
    expertise: 'ai-agents',
  },
  {
    slug: 'intent-classification',
    term: 'Intent classification',
    aka: 'Intent routing',
    definition:
      'Intent classification assigns each incoming request to a category of user intent. Used as intent routing, it runs before any large language model is called and decides which model, tool or rule should handle the request.',
    why: 'Routing by intent sends simple and known requests to a cache, a rule or a small model, and reserves large models for requests that need reasoning. It lowers cost and latency without reducing the quality of hard answers.',
    example:
      'An embedding model and a small classifier label a message as “order status”, which is answered from the order system directly, while “explain this contract clause” is routed to a large model.',
    related: ['small-language-model', 'llmops'],
    expertise: 'llmops-cost-governance',
  },
  {
    slug: 'small-language-model',
    term: 'Small language model',
    aka: 'SLM',
    definition:
      'A small language model (SLM) is a language model with far fewer parameters than frontier models, small enough to run cheaply on modest hardware and often available with open weights.',
    why: 'For narrow, repetitive tasks such as classification and extraction, a small model can match a large one at a fraction of the cost and latency, and it can run inside your own infrastructure.',
    example:
      'An open-weight small model hosted on the company’s own GPUs extracts fields from invoices, while a large hosted model is used only for ambiguous cases.',
    related: ['intent-classification', 'llmops', 'llm-evaluation'],
    expertise: 'llmops-cost-governance',
  },
  {
    slug: 'llmops',
    term: 'LLMOps',
    definition:
      'LLMOps is the set of practices for running applications built on large language models in production, covering evaluation, observability, cost control, model and prompt versioning, routing and governance.',
    why: 'A language-model feature changes behaviour when prompts, models or data change. LLMOps provides the measurement and controls that keep quality stable and spend predictable.',
    example:
      'Every request passes through a gateway that records the trace, applies the tenant’s budget, falls back to a second provider on failure and reports cost per feature.',
    related: ['llm-evaluation', 'intent-classification', 'small-language-model'],
    expertise: 'llmops-cost-governance',
  },
  {
    slug: 'llm-evaluation',
    term: 'LLM evaluation',
    aka: 'Evals',
    definition:
      'LLM evaluation is the practice of measuring a language-model system against a fixed set of test cases, scoring qualities such as correctness, faithfulness to sources, safety, latency and cost.',
    why: 'Evaluation turns “it seems better” into a number. It is what makes it safe to change a prompt, swap a model or adopt a cheaper one, because regressions are caught before release.',
    example:
      'A set of 200 real questions with expected answers is run on every change, and a release is blocked if faithfulness drops below the agreed threshold.',
    related: ['llmops', 'retrieval-augmented-generation', 'agentic-ai'],
    expertise: 'llmops-cost-governance',
  },
  {
    slug: 'agentic-sdlc',
    term: 'Agentic SDLC',
    definition:
      'An agentic software development lifecycle (agentic SDLC) is a delivery pipeline in which AI agents carry out the stages between a ticket and a validated feature, including specification, implementation, test generation and verification, under standards set by engineers.',
    why: 'It shifts engineering time from typing to specification, architecture and review, and can shorten delivery substantially when validation is built into the pipeline.',
    example:
      'A ticket triggers a pipeline that writes a spec, builds the feature, generates QA from the spec and passes the result to a validation agent before a human reviews the pull request.',
    related: ['multi-agent-system', 'agentic-ai', 'human-in-the-loop'],
    expertise: 'agentic-sdlc',
  },
  {
    slug: 'ai-architect',
    term: 'AI architect',
    definition:
      'An AI architect is a senior engineer who designs how AI systems are built and operated: which models and data they use, how retrieval, agents and evaluation fit together, and how quality, security and cost are controlled in production.',
    why: 'Most AI projects fail on architecture, not on the model. An AI architect makes the decisions that determine whether a prototype can become a reliable, affordable product.',
    example:
      'An AI architect decides that a support assistant needs a knowledge graph with hybrid retrieval, an intent router in front of the model, an evaluation suite as a release gate and a spend cap per tenant.',
    related: ['llmops', 'agentic-ai', 'retrieval-augmented-generation', 'knowledge-graph'],
    expertise: 'ai-agents',
  },
]

export function getTerm(slug: string): Term | undefined {
  return TERMS.find((term) => term.slug === slug)
}
