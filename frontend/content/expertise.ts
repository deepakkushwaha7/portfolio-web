/**
 * Expertise pages: one per capability a buyer or recruiter searches for.
 * Proof points come from Deepak's resume (Nov 2026) and must stay factual.
 */

export type Expertise = {
  slug: string
  name: string
  navLabel: string
  years: string
  title: string
  description: string
  headline: string
  lede: string
  definition: { term: string; text: string }
  problems: string[]
  approach: { title: string; detail: string }[]
  proof: { value: string; label: string }[]
  proofNote: string
  stack: string[]
  faqs: { q: string; a: string }[]
  keywords: string[]
  relatedOffers: string[]
}

export const EXPERTISE: Expertise[] = [
  {
    slug: 'ai-agents',
    name: 'AI agents & multi-agent systems',
    navLabel: 'AI agents',
    years: '2+ years in production',
    title: 'AI Agent Architect — Agentic & Multi-Agent Systems',
    description:
      'Deepak Kushwaha designs and ships production AI agents and multi-agent systems: planning, tool use, guardrails, human-in-the-loop and evaluation. Hire an AI agent architect who has run them at scale.',
    headline: 'AI agents that finish the job, with guardrails you can audit',
    lede: 'I design agentic and multi-agent systems that plan, call tools, ask a human when they should, and are measured against an evaluation suite before anyone relies on them.',
    definition: {
      term: 'What is an agentic system?',
      text: 'An agentic system is software in which a language model decides the next step toward a goal: it plans, calls tools and APIs, checks its own results and continues until the task is done or needs a person. A multi-agent system splits that work between specialised agents, such as a planner, a builder and a validator, that hand work to each other.',
    },
    problems: [
      'The demo works, but the agent fails on real inputs and nobody can say how often.',
      'Agents take actions in production systems with no approval step and no audit trail.',
      'One large prompt does everything, so every change breaks something else.',
      'Model spend grows with usage and there is no ceiling.',
    ],
    approach: [
      { title: 'Define the job and the score', detail: 'Each agent gets one responsibility and a written definition of a correct result. That definition becomes the evaluation set.' },
      { title: 'Plan, act, verify', detail: 'Planning is separated from execution, and a validation agent or deterministic check confirms the outcome before it is accepted.' },
      { title: 'Tools through a contract', detail: 'Agents reach your systems through typed tools and the Model Context Protocol, with least-privilege access and every call logged.' },
      { title: 'Humans where it matters', detail: 'Irreversible or high-value actions pause for approval. Low-risk work runs unattended.' },
      { title: 'Cost and quality in view', detail: 'Tracing, evaluation and per-task spend are visible from day one, with routing to smaller models when they are good enough.' },
    ],
    proof: [
      { value: '92–95%', label: 'of agent-built features pass client validation' },
      { value: '4–5×', label: 'faster delivery with the agentic pipeline' },
      { value: '5 stages', label: 'ticket → spec → build → QA → validation' },
    ],
    proofNote:
      'At Metis Labs I built Metis Engine, an agentic software delivery pipeline in which agents turn a ticket into a spec, build the feature, generate the QA and pass it to a validation agent.',
    stack: ['LangGraph', 'Claude Code subagents', 'MCP', 'LangChain', 'LangSmith', 'Braintrust', 'LiteLLM', 'PostgreSQL'],
    faqs: [
      {
        q: 'When is a multi-agent system worth it over a single agent?',
        a: 'When the work has distinct stages with different success criteria, such as planning, execution and review. Separate agents keep each prompt small, make failures easy to locate and let a cheaper model handle the simpler stages. For a single narrow task, one agent with good tools is simpler and usually better.',
      },
      {
        q: 'How do you keep an agent from doing damage?',
        a: 'Three layers. Tools expose only the actions the agent needs, risky actions wait for human approval, and every step is traced so behaviour can be reviewed and replayed. The agent is also scored on an evaluation set before release and after every change.',
      },
      {
        q: 'Which frameworks do you use?',
        a: 'LangGraph for stateful orchestration, Claude Code subagents and headless runs for engineering workflows, and the Model Context Protocol for tool access. The framework matters less than the evaluation and the guardrails around it.',
      },
    ],
    keywords: ['AI agent architect', 'agentic AI consultant', 'multi-agent systems expert', 'hire AI agent developer', 'LangGraph consultant', 'MCP developer'],
    relatedOffers: ['ai-agent', 'ai-partner'],
  },
  {
    slug: 'knowledge-graphs-ontology',
    name: 'Knowledge graphs & ontology design',
    navLabel: 'Knowledge graphs',
    years: '2 years',
    title: 'Knowledge Graph & Ontology Consultant — GraphRAG Architect',
    description:
      'Taxonomy and ontology design, knowledge graphs linked to vector search, and GraphRAG over live production data. Deepak Kushwaha builds the semantic layer that makes enterprise AI accurate.',
    headline: 'The semantic layer your AI is missing',
    lede: 'I design taxonomies and ontologies, build the knowledge graph on top of them and link it to vector search, so AI systems reason over how your business fits together instead of guessing from similar-looking text.',
    definition: {
      term: 'What is ontology-grounded RAG?',
      text: 'Ontology-grounded RAG is retrieval-augmented generation in which retrieval is guided by an explicit model of the domain: the entities that exist, how they relate and the rules between them. Instead of fetching text chunks that merely resemble the question, the system follows relationships in a knowledge graph and combines them with vector search, which produces answers that are complete, consistent and traceable to a source.',
    },
    problems: [
      'Vector search returns passages that sound relevant but miss the related facts that make an answer correct.',
      'The same product, customer or term means different things in different systems.',
      'Questions that span several records, such as “which orders are affected by this supplier change”, cannot be answered.',
      'Nobody can explain why the assistant gave a particular answer.',
    ],
    approach: [
      { title: 'Taxonomy first', detail: 'Agree the vocabulary with the people who run the business: categories, attributes and the terms that are really synonyms.' },
      { title: 'Ontology', detail: 'Model entities, relationships and constraints explicitly, at the level of detail the questions actually need.' },
      { title: 'Graph from live data', detail: 'Pipelines populate and refresh the graph from production systems, with entity resolution so one real thing is one node.' },
      { title: 'Link graph and vectors', detail: 'Nodes carry embeddings, so a query can start with semantic search and continue by following relationships.' },
      { title: 'Grounded, cited answers', detail: 'Responses reference the nodes and documents they came from, and quality is tracked on a fixed question set.' },
    ],
    proof: [
      { value: '2 yrs', label: 'taxonomy, ontology and knowledge-graph design' },
      { value: 'Live data', label: 'RAG over production systems, not static exports' },
      { value: 'Cited', label: 'grounded answers with sources' },
    ],
    proofNote:
      'At Metis Labs I architected the AI knowledge layer: taxonomy and ontology design, a knowledge graph linked to vector search, and RAG over live production data with grounded, cited answers. At The Branding Club the SKU-generation layer was built on a product taxonomy.',
    stack: ['Neo4j', 'PostgreSQL', 'pgvector', 'GraphRAG', 'Weaviate', 'Pinecone', 'LlamaIndex', 'LangChain'],
    faqs: [
      {
        q: 'What is the difference between a taxonomy, an ontology and a knowledge graph?',
        a: 'A taxonomy is a hierarchy of categories. An ontology adds the types of things that exist, the relationships allowed between them and the rules they follow. A knowledge graph is that ontology filled with your actual data: real products, customers and orders connected by real relationships.',
      },
      {
        q: 'When does GraphRAG beat plain vector RAG?',
        a: 'When answers depend on relationships or on combining several records: multi-hop questions, questions about everything connected to an entity, and domains where precise terminology matters. For simple lookups in a small document set, plain hybrid search is cheaper and good enough.',
      },
      {
        q: 'How long does it take to see a result?',
        a: 'A focused sprint of two to three weeks is enough to model one domain, load a working graph and measure the change in answer quality against your current system.',
      },
    ],
    keywords: ['knowledge graph consultant', 'ontology engineer', 'GraphRAG architect', 'ontology-grounded RAG', 'taxonomy design', 'Neo4j consultant', 'semantic layer for AI'],
    relatedOffers: ['knowledge-graph-sprint', 'ai-partner'],
  },
  {
    slug: 'rag-systems',
    name: 'Production RAG systems',
    navLabel: 'RAG',
    years: '3 years in production',
    title: 'RAG Architect — Production Retrieval-Augmented Generation',
    description:
      'Hybrid retrieval, grounding, citations and evaluation for RAG systems that hold up in production. Deepak Kushwaha has three years of production RAG across SaaS products.',
    headline: 'RAG that stays accurate after launch',
    lede: 'Three years of production RAG: hybrid retrieval, grounding with citations, and evaluation that catches a quality drop before your users do.',
    definition: {
      term: 'What makes RAG production-grade?',
      text: 'Production-grade RAG combines keyword and dense vector retrieval, re-ranks the results, grounds every answer in retrieved sources with citations, and is measured continuously for retrieval quality, hallucination rate, latency and cost. The retrieval design and the evaluation loop matter more than the choice of model.',
    },
    problems: [
      'Answers were good in testing and degraded as the document set grew.',
      'Exact terms such as part numbers and names are missed by embedding search.',
      'There is no measurement, so every prompt change is a guess.',
      'Token cost per answer is higher than the value of the answer.',
    ],
    approach: [
      { title: 'Hybrid retrieval', detail: 'BM25 for exact terms and dense vectors for meaning, fused and re-ranked.' },
      { title: 'Structure before chunks', detail: 'Documents are split along their real structure and enriched with metadata, and linked to a knowledge graph where relationships matter.' },
      { title: 'Grounding and citations', detail: 'The model answers only from retrieved context and returns the sources. When the context is insufficient it says so.' },
      { title: 'Evaluation as a release gate', detail: 'A fixed question set scores retrieval and answers on every change, so regressions block the release.' },
      { title: 'Cost per answer', detail: 'Caching, context trimming and model routing keep spend proportional to value.' },
    ],
    proof: [
      { value: '70%', label: 'less manual content effort at The Branding Club' },
      { value: '3 yrs', label: 'RAG in production' },
      { value: '100K', label: 'SKUs per batch through the generation layer' },
    ],
    proofNote:
      'At The Branding Club I designed the RAG and LLM content and SKU-generation layer on a product taxonomy using GPT-4 and Claude, with LangSmith and Helicone evaluations for quality, hallucinations and token cost.',
    stack: ['pgvector', 'Pinecone', 'Weaviate', 'BM25 + dense hybrid search', 'LangChain', 'LlamaIndex', 'LangSmith', 'Helicone'],
    faqs: [
      {
        q: 'Which vector database should we use?',
        a: 'If you already run PostgreSQL, start with pgvector: one less service to operate and pay for, and it handles most workloads. Dedicated stores such as Pinecone or Weaviate earn their place at larger scale or when you need their specific filtering and hybrid-search features.',
      },
      {
        q: 'How do you measure RAG quality?',
        a: 'With an evaluation set of real questions and expected answers. Retrieval is scored on whether the right sources were found, and answers on faithfulness to those sources, correctness and completeness. The scores are tracked over time alongside latency and cost.',
      },
    ],
    keywords: ['RAG architect', 'RAG consultant', 'production RAG expert', 'hybrid search RAG', 'LLM evaluation', 'retrieval-augmented generation developer'],
    relatedOffers: ['ai-agent', 'knowledge-graph-sprint'],
  },
  {
    slug: 'llmops-cost-governance',
    name: 'LLMOps & AI cost governance',
    navLabel: 'LLMOps & cost',
    years: '4.5 years in AI systems',
    title: 'LLMOps & AI Cost Governance — Intent Routing, SLMs, LLM Gateways',
    description:
      'Intent routing ahead of LLM calls, small language models on your own GPUs, a BYOK LiteLLM gateway, and evaluation and observability. Deepak Kushwaha builds AI platforms with a predictable bill.',
    headline: 'An AI stack with a predictable bill',
    lede: 'I run cost-governed AI platforms: requests are classified before they reach a large model, small open-weight models carry the routine work, and every call goes through a gateway that enforces budgets.',
    definition: {
      term: 'What is intent routing?',
      text: 'Intent routing classifies each request with an embedding model and a small classifier before any large language model is called. Simple or known intents are answered by rules, a cache or a small model, and only requests that need deep reasoning reach an expensive model. It lowers cost and latency without changing the quality of the hard answers.',
    },
    problems: [
      'Every request goes to the largest model, including the ones a lookup could answer.',
      'Spend is one line on an invoice, with no view by feature, tenant or team.',
      'A single provider outage takes the product down.',
      'Regulated data is sent to third-party APIs without a clear policy.',
    ],
    approach: [
      { title: 'Route before you generate', detail: 'An embedding plus small-classifier router decides what each request needs, independently of any LLM.' },
      { title: 'Right-size the model', detail: 'Open-weight small language models, selected per workload and served on your own GPUs where volume justifies it.' },
      { title: 'One gateway', detail: 'A LiteLLM gateway with bring-your-own-key, budgets, rate limits, fallbacks and per-tenant attribution.' },
      { title: 'Evaluate and observe', detail: 'Tracing and evaluation with LangSmith, Helicone or Braintrust, so a cheaper model is adopted only when it measures as good.' },
      { title: 'Govern', detail: 'Data-handling rules and documentation aligned with GDPR and the EU AI Act.' },
    ],
    proof: [
      { value: 'Koper', label: 'AI spend management product, owned as CTO' },
      { value: 'Own GPUs', label: 'open-weight SLMs selected per workload' },
      { value: 'BYOK', label: 'LiteLLM gateway with budgets and fallbacks' },
    ],
    proofNote:
      'At Metis Labs I run a cost-governed AI stack: intent routing ahead of LLM calls, open-weight small language models on our own GPUs, a BYOK LiteLLM gateway, and LLM evaluation and observability. Koper, one of the two products I own, is an AI spend management platform.',
    stack: ['LiteLLM', 'LangSmith', 'Helicone', 'Braintrust', 'Open-weight SLMs', 'GPU serving', 'Embedding classifiers', 'Kubernetes'],
    faqs: [
      {
        q: 'When does self-hosting a small model make sense?',
        a: 'When volume is high and steady, the task is narrow, and data should stay inside your infrastructure. Below that threshold a hosted API is cheaper once GPU and operations time are counted. I make the call with your actual volumes and present both costs.',
      },
      {
        q: 'How much can intent routing save?',
        a: 'It depends on your traffic mix. The saving comes from the share of requests that never need a large model, which is measured during a short audit before anything is built.',
      },
    ],
    keywords: ['LLMOps consultant', 'AI cost optimization', 'LLM cost governance', 'intent classification', 'small language models', 'LiteLLM gateway', 'EU AI Act engineering'],
    relatedOffers: ['ai-partner', 'ai-agent'],
  },
  {
    slug: 'agentic-sdlc',
    name: 'AI-native engineering',
    navLabel: 'AI-native engineering',
    years: 'Rolled out to a 20-person org',
    title: 'AI-Native Engineering — Agentic SDLC & Claude Code Rollouts',
    description:
      'Deepak Kushwaha builds agentic software delivery pipelines and rolls out Claude Code across engineering teams: engineering constitution, subagents, headless runners and ticket-to-PR automation.',
    headline: 'Software delivery where agents do the building and engineers do the judging',
    lede: 'I set up agentic delivery for engineering teams: a written spec goes in, agents build and test, a validation agent checks the result, and engineers review what matters.',
    definition: {
      term: 'What is an agentic SDLC?',
      text: 'An agentic software development lifecycle is a delivery pipeline in which AI agents carry out the stages between a ticket and a validated feature: writing the specification, implementing it, generating tests and verifying the result, with engineers setting standards and approving the output.',
    },
    problems: [
      'Developers use AI assistants individually, with no shared standards and uneven results.',
      'Agent-written code arrives faster than the team can review it.',
      'There is no way to tell whether AI tooling improved delivery or only activity.',
      'Small projects are priced as if every line were typed by hand.',
    ],
    approach: [
      { title: 'An engineering constitution', detail: 'The rules agents and people both follow: architecture boundaries, testing standards, definition of done.' },
      { title: 'Specialised subagents', detail: 'Separate agents for spec, build, QA and validation, each with its own context and tools.' },
      { title: 'Headless runs from the tracker', detail: 'A ticket in Linear triggers the pipeline and comes back as a pull request with evidence.' },
      { title: 'Validation before review', detail: 'Generated QA and an independent validation agent filter out failures before a human looks.' },
      { title: 'Measure outcomes', detail: 'Pass rate at client validation and lead time, not lines of code.' },
    ],
    proof: [
      { value: '92–95%', label: 'of agent-built features pass client validation' },
      { value: '4–5×', label: 'faster delivery' },
      { value: '~20', label: 'engineers, QA and DevOps on the platform' },
    ],
    proofNote:
      'At Metis Labs I built Metis Engine and rolled out the Claude Code agent platform, covering the engineering constitution, subagents, slash commands and a headless runner, for ticket-to-PR automation across a team in the Netherlands and India.',
    stack: ['Claude Code', 'Subagents & slash commands', 'Headless runners', 'Codex', 'Cursor', 'Linear', 'CI/CD', 'TypeScript', 'Python'],
    faqs: [
      {
        q: 'Does this replace engineers?',
        a: 'No. It changes where their time goes: less typing, more specification, architecture and review. The pipeline only works because experienced engineers define the standards and judge the result.',
      },
      {
        q: 'Is this why your build prices are low?',
        a: 'Yes. Fixed-price builds on this site run through the same kind of pipeline, with me reviewing architecture and every merge. Faster delivery is what makes the starting prices possible.',
      },
    ],
    keywords: ['agentic SDLC', 'AI-native engineering', 'Claude Code consultant', 'AI software delivery pipeline', 'ticket to PR automation'],
    relatedOffers: ['web-app-mvp', 'ai-partner'],
  },
]

export function getExpertise(slug: string): Expertise | undefined {
  return EXPERTISE.find((item) => item.slug === slug)
}
