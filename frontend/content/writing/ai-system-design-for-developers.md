---
title: "AI system design for developers: five layers from demo to product"
description: "The five layers between an AI demo and a product: an ontology and knowledge graph, hybrid retrieval, intent routing, agents with brakes, and evaluation as the release gate."
date: 2026-11-27
category: AI system design
expertise: knowledge-graphs-ontology
keywords:
  - AI system design
  - AI architecture for developers
  - ontology vs taxonomy vs knowledge graph
  - knowledge graph for LLM
  - hybrid retrieval GraphRAG
  - entity resolution
  - text to Cypher
  - LLM routing
  - AI agent design
  - LLM evaluation
takeaways:
  - "An AI demo is one prompt, one model and clean data. A product needs five more layers: structure, retrieval, routing, agents and evaluation."
  - A taxonomy sorts things into a tree, an ontology defines the types and the relationships allowed between them, and a knowledge graph stores real records in that shape.
  - "Hybrid retrieval uses vector search to find where to start and the knowledge graph to gather what is connected, and every fact keeps its source."
  - Route each request by intent before a large model runs, give agents an approval step and a loop limit, and let an evaluation suite block any release whose scores drop.
---

## Why AI demos break in production

Most AI demos have the same shape: one prompt, one model and a clean sample of data. It works on stage. Then it meets the real data of a real company, and five things break, usually in this order.

1. The model does not know how the business is organised, so it confuses customers with companies and products with orders.
2. It retrieves text that sounds like the question instead of the facts that answer it.
3. Every request goes to the largest model, and the bill grows with every user.
4. Once it can act, it acts too often, too fast and without anyone checking.
5. Nobody can say whether last week's change made it better or worse.

Each failure has a layer that fixes it. This article walks through all five, with the diagrams and code I use to explain them.

<figure data-figure="five-layers"></figure>

| Layer | The question it answers | What breaks without it |
| --- | --- | --- |
| 1. Structure | What exists in this business, and how is it related? | Answers mix up entities and miss connections |
| 2. Retrieval | Which facts answer this question, and where did each come from? | Plausible answers with no source |
| 3. Routing | Does this request need a large model at all? | Cost grows in step with usage |
| 4. Agents | What can the system do, and what needs a person? | Irreversible actions nobody approved |
| 5. Evaluation | Is this version better than the last one? | Quality drifts without anyone noticing |

## Layer 1: Structure — taxonomy, ontology and knowledge graph

This is the layer most teams skip, and the one I spend the most time on. It answers a simple question: what exists in this business, and how does it relate? There are three tools for it, and they are often confused because each one is built on the one before.

### Taxonomy vs ontology vs knowledge graph

<figure data-figure="structure"></figure>

**A taxonomy sorts things into a tree.** Product has Hardware and Software; Hardware has Laptop and Phone. The only relationship is "is a kind of". It gives a company one agreed vocabulary, which is worth a lot, but it cannot say that a customer places an order.

**An ontology defines types and the relationships allowed between them.** A Customer PLACES an Order. An Order CONTAINS a Product. A Customer BELONGS_TO a Company, and a Company SUPPLIES a Product. It is a schema: it contains no real customers yet. It also says what is not allowed. A Company cannot PLACE an Order in this model, only a Customer can.

**A knowledge graph is real records, linked by the ontology.** Priya N. PLACES Order 1042, which CONTAINS two Laptop X1. Every node has a type from the ontology, every edge is a relationship the ontology allows, and the Laptop X1 node points back to "Laptop" in the taxonomy.

|  | Taxonomy | Ontology | Knowledge graph |
| --- | --- | --- | --- |
| What it holds | Categories and their names | Types, relationships and rules | Real records and the links between them |
| Relationships | Only "is a kind of" | Any named relationship, with a direction and constraints | Instances of the ontology's relationships |
| Example | A Laptop is a kind of Hardware | A Customer PLACES an Order | Priya N. PLACES Order 1042 |
| How often it changes | Rarely | When the business changes | Every day, with the data |
| Common formats | A category table, SKOS | A schema file, OWL, SHACL | A property graph such as Neo4j, or an RDF store |

### Defining the ontology and the graph in code

In code, the ontology is small. This is enough for the example above:

```yaml
# ontology.yaml: the types and the relationships allowed between them
types:
  Customer: { key: customer_id }
  Company:  { key: company_id }
  Order:    { key: order_id, properties: [status, due_date] }
  # category links each product to the taxonomy tree
  Product:  { key: sku, category: taxonomy/Product }

relations:
  PLACES:     { from: Customer, to: Order }
  CONTAINS:   { from: Order,    to: Product, properties: [quantity] }
  BELONGS_TO: { from: Customer, to: Company }
  SUPPLIES:   { from: Company,  to: Product }
```

The knowledge graph is the same shape, filled with records. In a graph database such as Neo4j it looks like this:

```cypher
MERGE (c:Customer {customer_id: 'C-881', name: 'Priya N.'})
MERGE (a:Company  {company_id: 'K-17',  name: 'Acme BV'})
MERGE (o:Order    {order_id: '1042', status: 'open'})
MERGE (p:Product  {sku: 'X1', name: 'Laptop X1'})
MERGE (c)-[:BELONGS_TO]->(a)
MERGE (c)-[:PLACES]->(o)
MERGE (o)-[:CONTAINS {quantity: 2}]->(p)
```

The keys in the ontology become constraints in the database, so the same customer can never be stored twice under one id:

```cypher
CREATE CONSTRAINT customer_key IF NOT EXISTS
FOR (c:Customer) REQUIRE c.customer_id IS UNIQUE;

CREATE CONSTRAINT order_key IF NOT EXISTS
FOR (o:Order) REQUIRE o.order_id IS UNIQUE;
```

### How an LLM uses an ontology and knowledge graph

The ontology is not documentation. In a working system it does six jobs.

**1. It is the type checker for what the model writes.** Most of a company's knowledge is in emails, tickets and PDFs, and a language model is a good way to extract facts from them. It is also a confident way to extract wrong facts. So the model proposes facts as triples, and the ontology decides which ones enter the graph.

<figure data-figure="ontology-guard"></figure>

The check is a few lines, and it runs before anything is written:

```ts
type Triple = { subject: Entity; relation: string; object: Entity }

function validate(triple: Triple, ontology: Ontology): string | null {
  const rule = ontology.relations[triple.relation]
  const { subject, relation, object } = triple
  if (!rule) return `unknown relation ${relation}`
  if (subject.type !== rule.from) return `${relation} must start at ${rule.from}`
  if (object.type !== rule.to) return `${relation} must end at ${rule.to}`
  // Allowed: write it to the graph, with the source document attached.
  return null
}
```

Rejected triples are not thrown away. They go to a review queue, because a pattern of rejections usually means the ontology is missing something real.

**2. It decides when two mentions are the same thing.** "Priya N." in a ticket, "Priya Nair" in the CRM and `p.nair@acme.example` in an email should be one node. If they become three, every answer about her is incomplete. This is entity resolution, and the ontology tells it which keys to trust:

```ts
async function resolve(mention: Mention): Promise<NodeId | 'review'> {
  // 1. Exact keys first: ids and email addresses never guess
  const byKey = await graph.findByKey(mention.type, mention.keys)
  if (byKey) return byKey

  // 2. Then similar names, only among nodes of the same type and company
  const [best] = await graph.similar(mention, { sameCompany: true })
  if (best && best.score >= 0.92) return best.id

  // 3. Unsure: a person decides, instead of a silent duplicate
  return 'review'
}
```

**3. It turns questions into safe queries.** A model can write a graph query from a question if you give it the ontology as the schema. Two checks make that safe: the query may only use types and relationships the ontology defines, and it may only read.

```ts
const prompt = [
  'Write one read-only Cypher query that answers the question.',
  `Node labels: ${Object.keys(ontology.types).join(', ')}`,
  `Relationships: ${describeRelations(ontology)}`,
  `Question: ${question}`,
].join('\n')

const query = await model(prompt)
if (/\b(CREATE|MERGE|DELETE|SET|REMOVE|DROP)\b/i.test(query)) {
  throw new Error('rejected: the query writes')
}
if (usesUnknownLabels(query, ontology)) {
  throw new Error('rejected: outside the ontology')
}
// The real guard: run it as a database user that can only read.
const rows = await readOnlySession.run(query)
```

**4. It tells retrieval where to look.** When a question mentions a supplier, the ontology says which relationships lead from a Company to the orders that depend on it. That is layer 2.

**5. It gives agents their vocabulary.** Tools such as `find_orders(supplier)` take arguments typed by the ontology, so an agent cannot pass a customer where a company is expected. That is layer 4.

**6. It makes answers explainable.** An answer built from a path in the graph can show that path: this order, because it contains this product, which this supplier supplies.

Where to start: build the taxonomy from the words the business already uses, then model only the entities and relationships that your first fifty questions need. An ontology of the whole world is never finished. I go deeper on the three terms in [Ontology vs taxonomy vs knowledge graph](/writing/ontology-vs-taxonomy-vs-knowledge-graph).

## Layer 2: Retrieval — hybrid search with vectors and a knowledge graph

Vector search finds passages that read like the question. It is fast, it works on unstructured text, and it is the right first step. What it cannot do is follow a relationship. "Which open orders are at risk if Supplier X is late?" needs three hops: from the supplier to its products, from the products to the orders that contain them, then a filter on status. No paragraph in any document says that.

Hybrid retrieval uses both. Vectors find the entry points; the graph explains what is connected to them.

<figure data-figure="retrieval"></figure>

```ts
// 1. Text that reads like the question
const passages = await vectorSearch(question, { k: 8 })
// 2. The graph nodes those passages mention
const entities = await linkEntities(passages)
// 3. What is connected to them, along relations the ontology allows
const facts = await expandGraph(entities, {
  hops: 2,
  relations: ['SUPPLIES', 'CONTAINS'],
})
const context = rerank(question, [...passages, ...facts]).slice(0, 12)
// Every item keeps its source id, so every claim in the answer can cite one.
```

The graph step is an ordinary query:

```cypher
MATCH (s:Company {name: $supplier})-[:SUPPLIES]->(p:Product),
      (o:Order)-[:CONTAINS]->(p)
WHERE o.status = 'open'
RETURN o.order_id, p.sku, o.due_date
```

Each step has one job:

- **Entity linking** connects a passage to the graph. When documents are ingested, the extractor stores which nodes each chunk mentions, so at query time this is a lookup, not another model call.
- **Graph expansion** stays inside the relationships the question needs. Following every edge for two hops pulls in half the company.
- **Reranking** scores passages and facts together against the question and keeps the top few. A cross-encoder model does this well, and it is cheap because it only sees a short list.

Two rules make this layer trustworthy. The model answers only from the context it is given, and every claim in the answer points to a source. If there is no source, there is no claim, and "I don't know" is a correct answer.

Vector search alone is enough when each answer lives in one place: a policy, a manual, an FAQ. Add the graph when answers span several records, when questions need counts or exact identifiers, or when someone has to see why the answer is what it is. More on the trade-offs in [Knowledge graph vs vector database](/writing/knowledge-graph-vs-vector-database) and [Ontology-grounded RAG](/writing/ontology-grounded-rag).

## Layer 3: Routing — classify intent before a large model runs

A demo sends every request to the most capable model. In production, a large share of requests are greetings, status checks and questions asked an hour ago. They do not need a model built for multi-step reasoning, and some do not need a model at all.

<figure data-figure="routing"></figure>

A small classifier decides first. It can be an embedding model with a simple classifier on top, or plain rules for the obvious cases:

```ts
// A small model: milliseconds, and a fraction of the cost
const intent = await classify(message)

// Unsure? Do not guess cheaply.
if (intent.confidence < 0.7) return largeModel(message)

switch (intent.label) {
  case 'order_status':
    // A database read: no model call at all
    return orderStatus(intent.entities.orderId)
  case 'summarise':
  case 'extract':
    return smallModel(message)
  default:
    return largeModel(message)
}
```

The threshold of 0.7 is a starting point, not a rule. Tune it on a labelled sample of real requests: lower it and more traffic goes to cheap paths, raise it and fewer requests are misrouted.

The cache lane needs care. Reuse an answer only when it does not depend on live data, and key the cache by intent and entities rather than by the exact wording. "Where is order 1042?" and "status of 1042" are the same request. When the order changes, its cached answers expire with it.

Every model call, small or large, then goes through one gateway. The gateway:

- holds the budget per team and per feature, and stops calls when it runs out;
- logs every call with its model, tokens, cost and latency;
- applies rate limits;
- switches to a fallback model when a provider is down.

Without it, nobody can answer "what did this feature cost last month?" Start by labelling a week of real traffic; it shows how much could be routed away. Details in [Route before you generate](/writing/intent-routing-before-llm).

## Layer 4: Agents — a loop with brakes

An agent is a loop: take a goal, plan steps, call tools, check the result, repeat. The loop is easy to build. The brakes are the engineering.

<figure data-figure="agent-loop"></figure>

There are four brakes I put on every agent:

- **Typed tools.** Every tool has a schema, and malformed arguments are rejected before the tool runs.
- **A loop limit.** If the check fails, the agent plans again, up to a fixed number of attempts. Then it stops and reports what it tried.
- **Human approval for anything irreversible.** Payments, deletions and emails wait for a person. Reading data does not.
- **A trace.** Every plan, call and result is recorded, so a person can see why the agent did what it did.

```ts
const IRREVERSIBLE = new Set(['send_email', 'issue_refund', 'delete_record'])
const MAX_ATTEMPTS = 3

async function runAgent(goal: Goal) {
  const trace: Step[] = []
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const plan = await planner(goal, trace)
    for (const step of plan.steps) {
      const tool = tools[step.tool]
      // Throws on malformed arguments
      const args = tool.schema.parse(step.args)
      // A person decides; a refusal throws
      if (IRREVERSIBLE.has(step.tool)) await approval(step)
      trace.push({ step, result: await tool.run(args) })
    }
    const verdict = await check(goal, trace)
    if (verdict.ok) return { status: 'done', result: verdict.result, trace }
  }
  return { status: 'stopped', reason: 'loop limit reached', trace }
}
```

Not every tool needs the same brake. I sort them into three tiers before the agent gets any of them:

| Tier | Examples | Rule |
| --- | --- | --- |
| Read | `find_orders`, `get_customer` | Runs freely and is logged |
| Reversible write | `draft_email`, `create_ticket` | Runs, is logged and can be undone |
| Irreversible | `send_email`, `issue_refund`, `delete_record` | Waits for a person |

Two more rules sit around the loop. The agent acts with the permissions of the person who started it, never with an admin key. And the check step is a separate call that compares the result with the goal, not the planner marking its own work.

Most agent failures I see in demos are missing brakes, not weak models. The same idea at the scale of a whole delivery pipeline is in [Inside an agentic SDLC](/writing/agentic-sdlc-pipeline).

## Layer 5: Evaluation — the release gate for LLM changes

Every change to a prompt, a model, the retrieval or a tool changes the answers. Without measurement, the team learns about a regression from a customer. Evaluation turns that into a release gate.

<figure data-figure="eval-gate"></figure>

The suite starts with golden questions: real questions from real users, each with the answer and the sources a correct response must use. Fifty is enough to start; a few hundred is better. Good places to find them:

- support tickets and the questions people type into search;
- the people who answer these questions today, who know which ones are hard;
- questions the system should refuse or answer with "I don't know", so it is rewarded for not guessing.

On every change, the suite measures:

- **Accuracy** against the golden answers.
- **Groundedness**: the share of claims backed by a cited source. An LLM judge checks each claim, and the judge itself is checked against a sample of human labels.
- **Cost per answer**, from the gateway logs.
- **Latency**, at the 95th percentile, not the average.

The gate compares each number with the last release and fails the build when one gets worse by more than its tolerance:

```ts
const METRICS = [
  { key: 'accuracy',      better: 'higher', tolerance: 0.01 },
  { key: 'groundedness',  better: 'higher', tolerance: 0.01 },
  { key: 'costPerAnswer', better: 'lower',  tolerance: 0.002 },
  { key: 'p95LatencyMs',  better: 'lower',  tolerance: 300 },
] as const

const run = await evaluate(candidate, goldenSet)
const base = await loadBaseline('last-release')

const failed = METRICS.filter(({ key, better, tolerance }) =>
  better === 'higher'
    ? run[key] < base[key] - tolerance
    : run[key] > base[key] + tolerance,
)

if (failed.length > 0) {
  const names = failed.map((m) => m.key).join(', ')
  console.error(`Blocked: ${names} got worse`)
  process.exit(1)
}
```

A cheaper, faster version that is less grounded does not ship. That one rule prevents most of the quiet regressions I have seen.

The gate covers what you thought to test. Production covers the rest. After each release, sample real answers every day and score them for groundedness, watch the share of thumbs-down and "I don't know", and add every real failure to the golden set. The suite grows with the product.

## Where to start: the order to build the five layers

The layers are numbered from the data up, but that is not the order I build them in.

1. **Golden questions first.** Writing fifty real questions tells you what the system must know, which tells you what the ontology needs.
2. **Structure for those questions only.** A taxonomy from the business's own words, an ontology small enough to finish.
3. **Retrieval with sources.** Vectors and graph together, with citations from day one.
4. **Routing once there is traffic.** Label real requests before deciding what to route.
5. **Agents last.** Read-only tools first; anything irreversible behind approval.

## Questions developers ask

**Do I need a knowledge graph for RAG?** Not always. If each answer lives in one document, vector search with good chunking and a reranker is enough. You need the graph when answers connect several records, such as a supplier, its products and the orders that contain them.

**What is the difference between an ontology and a database schema?** A schema says how data is stored in one database. An ontology says what things are and how they may relate, whatever the storage. One ontology can describe data spread across a CRM, an ERP and a document store.

**Can an LLM build the ontology for me?** It can draft one. Give it documents and it will propose types and relationships worth considering. A person who knows the business has to decide what stays, because the ontology is a set of decisions, not a summary of the text.

**Which graph database should I use?** A property graph such as Neo4j is the simplest start for most application teams. RDF stores with OWL suit cases where you need standard vocabularies or formal reasoning. For a small graph, the database you already run may be enough. The ontology matters more than the engine.

The demo proves a model can answer. These five layers decide whether the answers can be trusted, afforded and improved. This is the technical side of the argument in [Building got cheap. Products didn't.](/writing/building-got-cheap-products-didnt): the build is the part that got cheap, and everything after it is the work.
