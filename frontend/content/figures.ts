/**
 * Illustrations that articles can place between paragraphs. In Markdown, write
 * on its own line, with a blank line above and below:
 *
 *   <figure data-figure="road"></figure>
 *
 * The label is the screen-reader description and the text used in llms-full.txt.
 * Components live in components/ArticleFigures.tsx. An unknown name fails the build.
 */
export const FIGURES = {
  'cost-shift': {
    label:
      'Two bars compare the cost of a product before and with AI agents. The build segment shrinks to a sliver; validation, distribution and scale stay the same size.',
    caption: 'What got cheap is the build. Validation, distribution and scale did not move. Illustrative, not to scale.',
  },
  road: {
    label:
      'A road with five stations: Build, which got cheap, then Validation, Distribution and Scale, which cost the same as before, and finally Product.',
    caption: 'The road after the build: three stations, and none of them got cheaper.',
  },
  'five-of-95': {
    label: 'A grid of 95 dots, one per team. Ninety fade out; five remain lit.',
    caption: 'Out of 95 teams, about 5 still here in three years. My estimate from what I have seen, not a statistic.',
  },
  funnel: {
    label:
      'Two panels. Before: a narrow build gate stops most ideas, and one becomes a product. Now: a wide build gate lets almost every idea through, and the product gate is as narrow as before, so still one becomes a product.',
    caption: 'The build no longer filters anyone out. Far more teams reach the road, and the road is as long as it ever was. Schematic.',
  },
  years: {
    label:
      'A timeline. A short first segment marks the first version, when the demo works. A long segment covering three years fills with feedback, fixes and releases.',
    caption: 'The first version proves it can be built. The next years of feedback, fixes and releases decide whether it deserves to exist.',
  },
  'five-layers': {
    label:
      'A reference architecture. A demo, which is one prompt, one model and clean data, passes through five layers to become a product: 1 Structure, an ontology and knowledge graph; 2 Retrieval, vector search plus graph expansion with sources; 3 Routing, classifying the request before any large model runs; 4 Agents, plan, act and check with approval for anything irreversible; 5 Evaluation, a test suite that gates every release. The product is grounded, costed, safe and measured.',
    caption: 'Five layers between a demo and a product. Each one fixes a failure the demo never met.',
  },
  structure: {
    label:
      'Three diagrams of the same business. Taxonomy: a tree where Product has Hardware and Software, Hardware has Laptop and Phone, and Software has CRM. Ontology: four types, Customer, Order, Company and Product, linked by allowed relationships: Customer PLACES Order, Order CONTAINS Product, Customer BELONGS_TO Company, Company SUPPLIES Product. Knowledge graph: real records in that shape: Priya N. PLACES Order 1042, Order 1042 CONTAINS two Laptop X1, Priya N. BELONGS_TO Acme BV, Acme BV SUPPLIES Laptop X1.',
    caption:
      'Taxonomy, ontology, knowledge graph: each layer builds on the one before. Dashed boxes are types; solid boxes are records. Fictional example data.',
  },
  'ontology-guard': {
    label:
      'A support email from Priya at Acme BV about order 1042 goes to an LLM extractor, which proposes four facts. Three are allowed by the ontology and written to the graph: Priya N. BELONGS_TO Acme BV, Priya N. PLACES Order 1042, Order 1042 CONTAINS two Laptop X1. The fourth, Acme BV PLACES Order 1042, is rejected because PLACES must start at a Customer, and it goes to a review queue.',
    caption: 'The ontology is the type checker for what the model writes. A fact that breaks it never reaches the graph. Fictional example data.',
  },
  retrieval: {
    label:
      'Hybrid retrieval for the question "Which open orders are at risk if Supplier X is late?". Vector search finds two passages: the supplier contract and an email warning of December delays. Graph expansion follows Supplier X SUPPLIES Laptop X1, then Laptop X1 is contained in open orders 1042 and 1051. Both are merged and reranked into one context where each item has a source. The model answers only from that context, and every claim in the answer cites a source.',
    caption: 'Vectors find where to start; the graph gathers what is connected. Every fact keeps its source. Fictional example data.',
  },
  routing: {
    label:
      'Requests pass through an intent classifier into three lanes. Cache or rule: a known answer, no model call. Small model: routine work such as classify, extract and summarise. Large model: hard, multi-step reasoning, which receives the fewest requests. All model calls pass through one gateway that holds budgets per team, logging, rate limits and fallback.',
    caption: 'Route by intent before a large model runs. The mix of requests is illustrative: measure your own traffic.',
  },
  'agent-loop': {
    label:
      'An agent loop: Goal, Plan, Act, Check, Done. When the check fails the agent plans again, up to three attempts, then stops and reports. Two brakes: a person approves anything irreversible, such as payments, deletions and emails, and a loop limit stops endless retries. A trace log shows each step; the last step, sending an email, waits for approval.',
    caption: 'An agent is a loop with brakes. Every step is in the trace, and the irreversible one waits for a person.',
  },
  'eval-gate': {
    label:
      'A release gate. A prompt change runs through an evaluation suite of golden questions and is compared with the last release. Accuracy rises from 91% to 92%, cost per answer falls from $0.012 to $0.009, and p95 latency rises from 2.1 to 2.3 seconds, within tolerance. Groundedness falls from 96% to 89%, so the change is blocked and does not ship.',
    caption: 'Evaluation is the release gate. Cheaper and faster does not ship if it is less grounded. Illustrative numbers.',
  },
  'harness-anatomy': {
    label:
      'The anatomy of an agent. The model sits outside the harness. The harness contains an interface layer (terminal, IDE, SDK, server), an agent loop at the centre, six subsystems around it: LLM integration, tools and actions, memory and context, safety and permissions, orchestration, extensibility, and a session layer for transcripts, resume and fork.',
    caption: 'Agent = model + harness. Seven subsystems around one loop, after Barbaste et al. (2026).',
  },
  'harness-stack': {
    label:
      'Two setups compared. Left, a harness on a harness: my own loop with its own permissions, memory and retries wraps Claude Code driven through its SDK, which already has a loop, permissions, memory and sub-agents. Result: two ideas of done, two permission systems, two drifting memories and split traces. Right, one harness made visible: Claude Code or the Agent SDK is the only loop, my configuration lives inside it as context files, hooks, skills and agent definitions, and Phoenix runs locally showing every agent and tool call. Result: one stop condition, one permission system, the whole run in one view.',
    caption: 'What I built first, and what I kept. The second loop added nothing the first did not already do.',
  },
  'two-buttons': {
    label:
      'The same request, add a Save button to the profile form, is built twice by a builder agent. Without a design system, Monday produces a green button with a 6px radius and Thursday a teal pill with larger padding. With tokens and one Button component, both runs produce the same button.',
    caption: 'Same agent, same request, two products. The fix is not a better prompt; it is one component. Fictional example.',
  },
  'prompt-vs-code': {
    label:
      'Two ways to protect the evals folder. Rule in the prompt: a context file says never modify files in evals; the agent edits evals/apply.test.ts and the change is allowed, because nothing checked the sentence. Rule in code: a PreToolUse hook protects evals, CLAUDE.md and .claude; the same edit is blocked with exit code 2, and the agent proposes the change in its summary instead.',
    caption: 'A prompt is a wish. A hook is a mechanism. Fictional example.',
  },
  foundations: {
    label:
      'The harness and its agents read from four foundations. 1 Design system: tokens and components, fixes same request two products. 2 Ontology: defined concepts with one name each, fixes no shared meaning. 3 Knowledge graph: connected facts, fixes shared meaning and gives the reviewer ground truth. 4 Evals and enforced limits: a release gate plus permissions and budgets in code, fixes blind review, prompt-only rules and runaway loops. Together they make the product.',
    caption: 'The harness is plumbing. These four are what the agents need to agree.',
  },
  'harness-decision': {
    label:
      'A decision path. Are you building on a coding agent or its SDK? Yes: configure it, do not wrap it. No: is the agent itself what your users run? Yes: build a harness, starting from a 100-line loop. No: use an agent SDK. Either way, next: traces first, then ontology, design system, evals and enforced limits.',
    caption: 'Most teams are on the left branch. Few need to build a loop at all.',
  },
  'agent-stack': {
    label:
      'An exploded stack of ten layers, from top to bottom, each with open-source options. 01 Client: web, mobile, API; Next.js and React. 02 API gateway and identity: auth, rate limits, quotas; Kong and Keycloak. 03 Agent orchestration: the harness; LangGraph and Temporal. 04A Model gateway: routing, fallback, budgets; LiteLLM and Envoy. 04B Context and data: hybrid RAG, SQL, memory; PostgreSQL and Qdrant. 05 Model inference: self-hosted models on GPUs; vLLM and Kubernetes. 06 Tools and execution: MCP, APIs, browser, sandboxes; FastMCP and Playwright. 07 Security and guardrails: policy checks, injection defence; NeMo Guardrails and OPA. 08 Quality and observability: traces, metrics, evals; Langfuse and OpenTelemetry. 09 Continuous improvement: failures to datasets to CI/CD; MLflow and Argo CD. Stages 05 and 09 are marked add when measured; the rest are needed from day one. Stages 03, 04A, 04B and 06 are highlighted as the agent core covered in this article.',
    caption:
      'The production stack around the agent. Highlighted: the agent core this article covers. "Day one" means the stage, not the tool; the tools are options, not recommendations.',
  },
  'agent-blueprint': {
    label:
      'The architecture of a production AI agent. A request with a session and a verified user enters the harness. Inside the harness five parts run in a loop: control flow, state and memory, context assembler, reasoning engine and tool executor, repeating observe, assemble, reason, act, update until an answer or a limit. The harness reads and writes three foundations: memory and knowledge in four tiers, an ontology of types, relationships, states and tool scopes, and tools and systems such as orders, payments, a CRM and SQL views.',
    caption: 'The whole agent on one page. The model is one box; everything else is yours to build.',
  },
  'memory-tiers': {
    label:
      'Four memory tiers. 1 Hot working state: step, intent, entity IDs and a short summary, kept in process memory and one Postgres row that expires with the session. 2 Checkpoints and traces: one row per step with large payloads stored as a link, in Postgres and object storage, traces kept 14 to 30 days. 3 Knowledge and graph: policies as embeddings and entities as a graph, in pgvector and graph tables, written by pipelines rather than chat. 4 Learned memory: distilled facts per user, one row per key, upserted after the turn. Below: mutable status always comes from a live tool; stable signal comes from learned memory.',
    caption: 'Split data by how long it lives and how often it is read. Retention periods are examples, not rules.',
  },
  'ontology-hub': {
    label:
      'An ontology file for refunds defines the types User, Order, Refund and PaymentMethod, and the refund states requested, approved, processing at bank and settled. It feeds four places: the knowledge graph, where a fact such as Company PLACED Order is rejected; the context assembler, which resolves "my refund" to RFD-5512; tool contracts, such as issue_refund writes Refund; and business rules, where a transition from settled back to approved is refused.',
    caption: 'One file of meaning, four consumers. Change it once and the graph, prompts, tools and rules move together. Fictional example data.',
  },
  'tool-gate': {
    label:
      'The model asks for get_refund_details with order ORD-8841 and user usr_77. From here deterministic code runs with no model. Identity: the user comes from the verified session, usr_42, and usr_77 is ignored. Schema: the order ID matches the format. Policy: a read tool scoped to the user\'s own orders, within rate limits. Idempotency: applies only to writes. Execute: a select from the refund view for usr_42 returns one row. The result goes back to the model as a small structure: processing at bank, 2,499 rupees, expected 11 December 2026.',
    caption: 'The model proposes; code disposes. A wrong or injected user ID never reaches the database. Fictional example data.',
  },
  'harness-loop': {
    label:
      'The harness loop: Observe, load state and memory; Assemble, build the prompt within budget; Reason, the model returns an answer or a tool call; Act, run the tool through the gates; Update, add the result and write a checkpoint. A return path goes from Update back to Assemble while no exit condition is met. The loop stops on a final answer, the step limit, the token or spend budget, a needed approval, or an unrecoverable error. Limits are set by the caller, never by the model.',
    caption: 'Every harness runs this loop, whatever it is called. The exits matter as much as the steps.',
  },
  'refund-trace': {
    label:
      'A trace of the refund request "Refund my order ORD-8841, it arrived damaged" from usr_42. Observe: session sess_901, no learned memory for refunds. Iteration 1: the model calls get_order; the tool returns delivered three days ago, 2,499 rupees; checkpoint 1. Iteration 2: the model calls check_refund_eligibility for a damaged item; a rule in code, within 7 days and under 5,000 rupees, auto-approves; eligible. Iteration 3: the model calls issue_refund; with idempotency key refund:ORD-8841 the refund RFD-5512 is approved; checkpoint 3. Iteration 4: final answer, refund approved, 3 to 5 working days to UPI. After the turn, learned memory records the preferred refund channel as UPI. The model decided the steps; code enforced identity, the 7-day window, the 5,000-rupee limit and no double refund.',
    caption: 'Four iterations, three decisions by the model, every check by code. Fictional example data.',
  },
  'harness-shapes': {
    label:
      'Five shapes of harness. State machine: retrieve, reason and tool in a loop, respond; fits strict paths, retries and approval pauses. Roles and tasks: researcher, writer, reviewer; fits internal pipelines with clear roles. Conversation: agents talk and a selector picks the next speaker; fits code-and-debug loops and exploration. Agent SDK: the provider\'s loop plus your tools, hooks and permissions; fits a proven loop you configure. Custom: your loop, Postgres checkpoints and your gates; fits when the loop is the product.',
    caption: 'Harnesses differ mainly in how they model control flow. Choose the shape that matches your path.',
  },
  'cost-cascade': {
    label:
      'A cascade of requests. All requests reach rules and cache, where known questions are answered with no model call. Fewer reach workflows, where known paths run as code and a model is called only for judgement. Fewer still reach a small model for classification, extraction and formatting. The fewest reach a frontier model for planning and unusual cases. Two controls apply to every run: caps on steps, tokens per run and spend per tenant, and small, stable prompts that send IDs instead of documents and put fixed parts first so they cache.',
    caption: 'Each step down costs more, so fewer requests should reach it. The shares are illustrative: measure your own traffic.',
  },
} as const

export type FigureName = keyof typeof FIGURES

/** Matches a figure marker in Markdown or in the rendered HTML. */
export const FIGURE_MARKER = /<figure data-figure="([a-z0-9-]+)"><\/figure>/g

export function isFigureName(name: string): name is FigureName {
  return Object.prototype.hasOwnProperty.call(FIGURES, name)
}
