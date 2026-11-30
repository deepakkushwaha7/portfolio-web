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
} as const

export type FigureName = keyof typeof FIGURES

/** Matches a figure marker in Markdown or in the rendered HTML. */
export const FIGURE_MARKER = /<figure data-figure="([a-z0-9-]+)"><\/figure>/g

export function isFigureName(name: string): name is FigureName {
  return Object.prototype.hasOwnProperty.call(FIGURES, name)
}
