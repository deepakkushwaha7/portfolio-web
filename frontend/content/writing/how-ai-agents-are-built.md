---
title: "How AI agents are actually built: the layers, the loop and the bill"
description: How production AI agents are built, layer by layer, from reasoning and memory to ontology, tools and the harness loop, and how to cut per-request cost.
date: 2026-12-07
category: AI agents
expertise: ai-agents
keywords:
  - how AI agents are built
  - agentic AI architecture
  - AI agent layers
  - agent harness loop
  - agent memory management
  - ontology for AI agents
  - AI agent tools
  - LangGraph vs CrewAI vs AutoGen
  - custom agent harness
  - reduce LLM API cost
takeaways:
  - "An agent is a rented reasoning engine inside four things you build yourself: memory, meaning, tools and a loop."
  - "The model is stateless. Everything it knows on a turn is what the harness packed into the prompt, so memory is a harness problem, not a model problem."
  - "Tools contain no model. Identity, validation, business rules and idempotency are code, and the ontology defines what each tool may read or change."
  - "The per-request bill is an architecture decision: route before you call, use workflows where the path is known, keep prompts small, and cap every run."
---

From what I see in the Indian market, most agent products are built the same way. A team takes a frontier model it pays for per request and adds retrieval over its own data, usually a vector store and sometimes a knowledge graph. Then it wraps all of that in a harness that turns the model into something that acts.

I spent the past weeks checking whether that picture is complete. It is mostly right. It misses two layers, and it hides one decision that sets the monthly bill. This article is the full picture, written as a reference: what each layer does, what it stores, and where the loop runs. It also covers where ontology fits and how to keep a pay-per-request model affordable.

One example runs through the whole article. A customer writes: *"Refund my order ORD-8841, it arrived damaged."* Two days later the same customer asks: *"Where is my refund?"* All data in the example is fictional.

## The map

Here is the whole architecture first. Every section below zooms into one part of it.

<figure data-figure="agent-blueprint"></figure>

| Layer | Its job | Where the truth lives |
| --- | --- | --- |
| Reasoning engine | Understand the request, plan, choose a tool, write the answer | Nowhere. The model holds no state between calls |
| Knowledge and memory | Give each turn the right facts, history and preferences | Four storage tiers, each with its own lifetime |
| Ontology | Define what exists, how it relates and which changes are allowed | One versioned file, shared by everything else |
| Action tools | Read and change real systems | Your services and databases, behind deterministic code |
| Harness | Run the loop: observe, assemble, reason, act, update, decide | Checkpoints, so a run can stop and resume |

The usual picture has the model, retrieval and the harness. The two layers it misses are **action tools** and **ontology**. Without tools, the system is a question-answering bot, however good its retrieval. Without ontology, the tools, the graph and the prompts each use their own words for the same things, and they drift apart.

## Layer 1: the reasoning engine

The model is the part you rent. It reads a prompt and returns one of two things: text for the user, or a structured request to call a tool, such as `get_order({"order_id": "ORD-8841"})`. That is all it does.

Three facts about it shape everything else.

**It is stateless.** The model remembers nothing between calls. On every turn it knows exactly what the harness put in the prompt: the instructions, the retrieved facts, the tool definitions and the recent history. If a fact is missing from the prompt, the model does not know it. This is why memory is a harness problem, not a model problem.

**It decides, it does not execute.** A tool call is a request. Running it, checking who is asking and applying the business rules all happen in your code, after the model has finished.

**It is the wrong place for anything exact.** Arithmetic, policy thresholds, permissions and the current status of an order belong in code and databases. The model is for judgement: what the customer means, which step comes next, and how to say the answer.

That last point gives the first cost lever. Not every step needs the same model. A small, cheap model can classify intent, extract an order number or format a reply. A large model is worth paying for only when the step needs planning or an unusual case. I cover routing in the section on the per-request bill.

## Layer 2: knowledge and memory

This is the biggest piece of an agent, and the easiest to get wrong. The common failure is to save every prompt, every tool payload and every chat line into one database on every step. That makes each step slower, storage grows without limit, and the prompt fills with old text that confuses the model.

The fix is to split data by how long it must live and how often it is read. I use four tiers.

<figure data-figure="memory-tiers"></figure>

### Tier 1: hot working state

This is the scratchpad for one run: the current step, the detected intent, the entity IDs found so far, a few working facts and a short summary of earlier turns. It is read and written on every step, so it stays small and structured, and it expires with the session.

```json
{
  "session_id": "sess_901",
  "user_id": "usr_42",
  "step": 2,
  "intent": "refund_request",
  "entities": { "order_id": "ORD-8841" },
  "facts": {
    "order_status": "delivered",
    "delivered_days_ago": 3,
    "amount_inr": 2499
  },
  "summary": "Customer reports ORD-8841 arrived damaged."
}
```

Many reference architectures put this tier in Redis from day one. Redis is a fine choice at scale. I start with the process memory of the running harness plus one Postgres row per session with an expiry time. I add a cache only when a measurement shows the database is the bottleneck. One database is one bill, one backup and one thing to secure.

### Tier 2: checkpoints and traces

A checkpoint is a snapshot of the state after each step. It lets a run resume after a crash, pause for a human approval and continue days later, or be replayed when someone asks why the agent did what it did.

Keep checkpoints lean. Store IDs and links, never copies of large payloads. Full prompts and raw tool responses go to cheap object storage, written in the background so they never slow the loop down. The checkpoint holds the link.

```sql
INSERT INTO agent_checkpoints
  (session_id, step, state, trace_uri)
VALUES (
  'sess_901', 2,
  '{"order_id":"ORD-8841","order_status":"delivered"}',
  's3://agent-traces/2026/12/07/sess_901_2.json.gz'
);
```

Set a retention period for traces, for example 14 to 30 days for debugging. Keep records your compliance rules require for as long as they say.

### Tier 3: knowledge and the graph

This tier holds what the business knows, not what the user said. Policies, SOPs and help articles are split into chunks and stored with embeddings, so they can be found by meaning. Entities and their relationships go into a knowledge graph, so the agent can follow links: this user placed this order, which has this refund, which settles to this payment method.

Data reaches this tier through pipelines and domain events, never straight from chat. When the order service creates a refund, an event adds the edge. When the policy team changes the refund policy, a pipeline re-embeds the document.

```sql
-- Policy chunk with its embedding (pgvector)
INSERT INTO policy_chunks (doc_id, domain, content, embedding)
VALUES ('pol_refund_sla_v4', 'refunds',
        'Approved refunds reach UPI or bank in 3–5 working days.',
        $1)
ON CONFLICT (doc_id) DO UPDATE
SET content = EXCLUDED.content,
    embedding = EXCLUDED.embedding;

-- Entities and links, written by domain events
INSERT INTO edges (src, rel, dst) VALUES
  ('usr_42',   'PLACED',     'ORD-8841'),
  ('ORD-8841', 'HAS_REFUND', 'RFD-5512')
ON CONFLICT (src, rel, dst) DO NOTHING;
```

A dedicated graph database does the same job with `MERGE` statements. I keep the graph in Postgres tables until the queries need deep traversal; [pgvector](https://github.com/pgvector/pgvector) handles the embeddings in the same database. My notes on [knowledge graphs versus vector databases](/writing/knowledge-graph-vs-vector-database) cover when each one is the right tool.

### Tier 4: learned memory

When people say an agent "learns", it almost never means the model is retrained. It means the harness saves a few distilled facts after a task, so the next conversation starts with them: *this customer prefers refunds to UPI*, *this customer had a damaged-item refund in December*.

Two rules keep this tier useful. First, never write raw conversation into it. A background job reads the finished turn, extracts atomic facts with a confidence and a source, and drops the rest. Second, one row per fact key. A new value replaces the old one instead of sitting next to it.

```sql
INSERT INTO learned_memory
  (user_id, fact_key, fact_value, confidence, source_session)
VALUES ('usr_42', 'preferred_refund_channel', 'UPI', 0.96, 'sess_901')
ON CONFLICT (user_id, fact_key) DO UPDATE
SET fact_value     = EXCLUDED.fact_value,
    confidence     = EXCLUDED.confidence,
    source_session = EXCLUDED.source_session,
    updated_at     = now();
```

Lessons about the system itself, such as a better way to resolve a type of case, do not go here. They go into versioned prompts, tool descriptions or the eval suite, where a person reviews them.

### What happens next time

Two days later the customer opens a new session and asks, *"Where is my refund?"* They do not repeat the order number. This is where the tiers earn their keep.

| Tier | What happens in session `sess_902` |
| --- | --- |
| Hot state | A new session row, seeded with the open case: ORD-8841, RFD-5512 |
| Learned memory | Read at the start. The preferred channel is UPI, so the agent does not ask |
| Knowledge | The refund policy is fetched only if it is needed, for example if the customer says it has been six working days |
| Live tool | `get_refund_details` is called again, because the status may have changed |
| Checkpoints | New rows for the new steps; old traces are not read |

The rule behind that table is the most useful one in this article. **Mutable status comes from a live tool, every time. Stable signal comes from memory.** The refund status changes when the bank settles it. A memory of "processing at bank" from two days ago is a wrong answer waiting to be given.

## Layer 3: ontology, where meaning lives

The usual picture leaves ontology out, and that is why so many agents feel almost right. The customer says "my refund". The help article says "reimbursement". The database column says `rfd_status`, and the tool is called `get_return_info`. A model can guess that these are the same thing. A production system should not have to guess.

An ontology is a short, versioned definition of the domain. For the refund example it says:

- **Types:** User, Order, Refund, PaymentMethod, each with its key.
- **Relationships:** a User PLACED an Order; an Order HAS_REFUND a Refund; a Refund SETTLES_VIA a PaymentMethod.
- **States and allowed transitions:** a refund goes from requested to approved, then processing at the bank, then settled or failed.
- **Which tool touches which type**, and whether it reads or writes.

```yaml
# ontology/refunds.yaml (sketch)
types:
  User:   { key: user_id }
  Order:  { key: order_id }
  Refund: { key: refund_id }
relations:
  - User PLACED Order
  - Order HAS_REFUND Refund
  - Refund SETTLES_VIA PaymentMethod
states:
  Refund:
    requested: [approved, rejected]
    approved: [processing_at_bank]
    processing_at_bank: [settled, failed]
    failed: [approved]
tools:
  get_refund_details: { reads: Refund }
  issue_refund: { writes: Refund, from: requested, to: approved }
```

That one file then feeds four places.

<figure data-figure="ontology-hub"></figure>

1. **The knowledge graph.** The ontology is the graph's schema. A fact a model extracts that breaks it, such as a Company placing an Order, is rejected before it is written. I wrote about this in [ontology-grounded RAG](/writing/ontology-grounded-rag).
2. **The context assembler.** "My refund" resolves to a Refund linked to this user, so the prompt gets RFD-5512, not a guess.
3. **The tool contracts.** Enums, ID formats and read or write flags are generated from the ontology at build time, so tools and graph cannot drift apart.
4. **The business rules.** A tool that tries to move a refund from settled back to approved fails, because the transition is not in the file.

If the difference between an ontology, a taxonomy and a knowledge graph is still fuzzy, [this explainer](/writing/ontology-vs-taxonomy-vs-knowledge-graph) covers it.

## Layer 4: action tools, with no model inside

Tools are what turn a question-answering system into an agent. They read and change real systems: the order service, the payments gateway, a CRM, a SQL view, a sandbox that runs code.

Look closely at one tool call and you notice something important. **Once the model has asked for a tool, the model is out of the picture.** Everything from that point is ordinary, deterministic code. That is where data safety comes from.

<figure data-figure="tool-gate"></figure>

Every call passes the same gates, in this order.

1. **Bind identity.** The user and tenant come from the verified session, never from the model's arguments. If the model writes `user_id: "usr_77"`, by mistake or because a prompt injection told it to, the value is ignored.
2. **Validate the input.** Types, required fields, ID formats and ranges are checked against the schema before anything touches a database.
3. **Apply policy and business rules.** Permissions, rate limits and rules such as *auto-approve damaged-item refunds within 7 days of delivery and under ₹5,000* live here, in code. A rule written only in the prompt is a wish, not a control.
4. **Make writes idempotent.** Every write carries a key, such as `refund:ORD-8841`, so a retry cannot pay twice.
5. **Execute and normalise.** Call the service, catch timeouts, and return a small structured result or a clear error the model can reason about on the next step.

### The 200-tool problem

The natural worry is that this means writing a tool for every small piece of business logic. Teams handle it in four ways, and none of them is "let the model invent tools at runtime". A tool generated on the fly against live data can skip a tenant filter, read another customer's order or issue a duplicate refund. For a running business that is not an option.

- **Design tools around intents, not endpoints.** One `get_refund_details` that returns status, amount, channel and expected date replaces four narrow getters. Fewer tools also mean shorter prompts and fewer wrong choices by the model.
- **Generate tools from contracts at build time.** An OpenAPI spec, the ontology, or an [MCP](https://modelcontextprotocol.io) server describes the operation once. A build step turns it into typed tool code and tests, which a person reviews before deploy.
- **Keep reads flexible but scoped.** If you need ad hoc questions, give the agent a query tool limited to approved views, read-only, scoped to the tenant and with a row limit. Never raw SQL from a model string.
- **Keep writes explicit.** Every state-changing tool is hand-checked, rule-gated and idempotent. There are usually far fewer of these than reads.

Here is what a read tool looks like in this style. `defineTool` is a sketch, not a library; the shape matters, not the names.

```ts
export const getRefundDetails = defineTool({
  name: 'get_refund_details',
  description: 'Status, amount and expected date of a refund.',
  kind: 'read',
  input: z.object({
    order_id: z.string().regex(/^ORD-\d{4}$/),
  }),
  async run({ order_id }, ctx) {
    // ctx.userId comes from the verified session
    return db.refundView.findFirst({
      where: { orderId: order_id, userId: ctx.userId },
      select: { status: true, amountInr: true, expectedBy: true },
    })
  },
})
```

The description and schema are the only parts the model sees. Writing them well is the "instructions in a certain format" that actually help: a clear name, typed parameters, enums and one short example. Everything inside `run` is invisible to the model and enforced on every call.

## Layer 5: the harness and its loop

The harness is everything around the model. In my last article I used [a source-code study of eleven production coding agents](https://arxiv.org/abs/2609.00006) to define it, and argued that [you should not wrap one harness in another](/writing/multi-agent-harness-isnt-the-product). Here I focus on what happens inside one harness on a single request.

A harness has four working parts:

- **State and memory manager:** loads the tiers at the start, writes checkpoints after each step, and queues the learned-memory job at the end.
- **Context assembler:** builds each prompt within a token budget, using the instructions, the working state, the relevant knowledge, the resolved entities and the tool definitions.
- **Tool router and executor:** turns the model's tool call into a gated, deterministic call, as described above.
- **Control flow engine:** decides what happens next: loop again, pause for a person, or stop.

### The loop

Every harness, whatever it is called, runs the same loop.

<figure data-figure="harness-loop"></figure>

1. **Observe.** Load the state: hot state, checkpoint, learned memory for this user.
2. **Assemble.** Pack the prompt within the token budget.
3. **Reason.** Call the model. It returns an answer or a tool call.
4. **Act.** Run the tool through the gates.
5. **Update.** Add the result to the working state and write the checkpoint.
6. **Decide.** Stop if there is a final answer, the step limit or budget is reached, an approval is needed, or an error cannot be recovered. Otherwise go back to step 2.

The loop is short in code. This sketch leaves out error handling, but the structure is complete.

```ts
async function runAgent(session: Session, message: string) {
  const state = await loadState(session)            // observe
  state.history.push({ role: 'user', content: message })

  for (let step = 1; step <= MAX_STEPS; step++) {
    const prompt = assemble(state, TOOLS)           // assemble
    const out = await model.generate(prompt)        // reason
    budget.charge(out.usage)

    if (out.type === 'answer') {
      await saveCheckpoint(state, step)
      queueMemoryExtraction(session)
      return out.text
    }

    const result = await executeTool(out.call, session) // act
    state.observations.push({ call: out.call, result })
    await saveCheckpoint(state, step)               // update

    if (budget.exceeded() || result.needsApproval) {
      return pause(state, result)                   // decide
    }
  }
  return stopAndReport(state, 'step limit reached')
}
```

The step limit and the budget are set by the caller, not by the model. An agent that decides for itself when it has spent enough will not stop when it should.

### The refund, one iteration at a time

Here is the first request from the example as a trace.

<figure data-figure="refund-trace"></figure>

Notice who did what. The model made three decisions: look up the order, check eligibility, issue the refund. Code made every check: who the customer is, whether the order is within the 7-day window, whether the amount is under the auto-approval limit, and whether this refund was already issued. If the amount had been ₹8,000, the eligibility tool would have returned `needs_approval`, and the loop would have paused for a person instead of calling `issue_refund`.

### Off-the-shelf harnesses, and when to build your own

You do not have to write the loop yourself. The established options differ mainly in how they model control flow.

<figure data-figure="harness-shapes"></figure>

| Harness | How it models the loop | Fits well |
| --- | --- | --- |
| [LangGraph](https://github.com/langchain-ai/langgraph) | A state machine. You define nodes, edges and every path back; one typed state object is checkpointed after each node | Customer-facing flows with strict paths, retries and approval pauses |
| [CrewAI](https://github.com/crewAIInc/crewAI) | An org chart. Agents with roles take tasks in sequence or from a manager agent; an outer flow chains them | Internal pipelines with clear roles, such as research, then write, then review |
| [AutoGen](https://github.com/microsoft/autogen) | A conversation. Agents exchange messages and a selector picks who speaks next until a stop condition | Code-and-debug loops and open-ended exploration |
| Agent SDKs, such as the [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) | A finished harness from the model provider, configured with your tools, hooks and permissions | Teams that want a proven loop and will configure rather than build |
| Custom | Your own state machine, with checkpoints in your own database | When the loop is your product, or compliance needs every line to be yours |

A note on AutoGen: Microsoft has been moving it towards its newer Agent Framework, so read the repository README for its current status before you start a project on it.

How I choose:

- **If the path is known, it is a workflow, not an agent.** Write it as code with model calls at the few steps that need judgement. Anthropic's [guide to building effective agents](https://www.anthropic.com/engineering/building-effective-agents) makes the same distinction between workflows and agents, and it is the most useful one in this field.
- **If the agent writes to customer data, choose explicit control flow.** A graph you define, or your own state machine. Emergent conversation between agents is the wrong shape for issuing refunds.
- **Build your own harness when the loop is the product**, or when you need to own every line. The four parts above, a Postgres checkpoint table and the loop sketch are a few hundred lines. That is less code than most teams expect, and less than they write to work around a framework that does not fit.
- **Pick one.** A framework around an SDK around a model gives you two loops, two permission systems and split traces. My [harness article](/writing/multi-agent-harness-isnt-the-product) covers what goes wrong.

## The per-request bill

Paying per request is fine. Paying for requests you did not need is the problem, and in an agent it compounds. Each step of the loop sends the instructions, the tool definitions and the growing history again. A four-step task costs at least four prompts, and each one is longer than the last.

The cost of one task is roughly the sum, over every step, of input tokens times the input price plus output tokens times the output price, plus whatever the tools cost. Every lever below shrinks one term in that sum.

<figure data-figure="cost-cascade"></figure>

1. **Do not call a model when you do not need to.** Classify the request first. Known questions get a cached answer or a rule, with no model call at all. I wrote about this in [intent routing before the LLM](/writing/intent-routing-before-llm).
2. **Use workflows where the path is known.** A refund-status check is the same four steps every time. As a workflow, it calls a model once to phrase the answer. As an autonomous loop, it calls a model at every step to rediscover the path.
3. **Route by difficulty.** Small models for classification, extraction and formatting. The frontier model only for planning and unusual cases.
4. **Keep the prompt small and stable.** Send IDs and compact facts, not raw documents. Summarise old turns. Put the parts that never change, such as instructions, tool definitions and the ontology, at the start in the same order every time, so the provider's prompt caching can bill them at its lower cached rate.
5. **Cap every run.** A step limit, a token budget per run and a spend limit per tenant, all enforced in the control flow engine. A loop without a cap is an open invoice.
6. **Distil later, with evidence.** Once you have logged thousands of successful runs of one task, a small open-weight model fine-tuned on them can often take that task over. Do it only with an eval suite that proves the small model is as good on your cases, and keep the same harness and tools.

Measure before you optimise. Log the tokens, model and cost of every step from the first day. The breakdown usually shows that one or two steps carry most of the cost, and those are the ones worth fixing.

## The production stack around the agent

Everything so far is the agent itself. In production it sits inside a larger stack, and the agent is only part of it. Reference diagrams of that stack usually split it into nine stages, each with open-source tools to choose from. I find them a useful checklist, as long as you read them the right way.

<figure data-figure="agent-stack"></figure>

Five things stand out once you lay the stack out like this.

**The agent is one stage of nine.** This article has covered orchestration (03), the model gateway and context (04A and 04B) and tools (06). The other stages are what turn a working agent into a service people can trust: who may use it, what it may never do, how you know it worked, and how it gets better.

**There are two gateways, and they answer different questions.** The API gateway in front asks who is calling and how often. The model gateway behind the harness asks which model, which fallback when a provider is down, and whose budget pays. Most of the cost levers from the previous section live in the model gateway. If every model call goes through one function that logs, routes and enforces budgets, you can change models without touching the agent.

**Guardrails are a layer, not a sentence in the prompt.** Inputs are checked for injection and personal data before the model sees them. Outputs are checked against policy and sources before the user sees them. Rules are written as code. The tool gates from layer 4 are part of this stage, not a replacement for it.

**There are two loops, not one.** The harness loop runs per request and takes seconds. The improvement loop runs over weeks: failures show up in traces (08), become test cases and datasets (09), and gate the next release in CI. Teams that build only the first loop ship an agent that never gets better, except when someone happens to notice a bad answer.

**Self-hosted inference is a later decision.** Running your own models on GPUs (05) pays off when volume makes per-token prices cost more than GPUs you keep busy, or when latency or data residency requires it. Until then, the provider's API is your inference cluster, and you pay nothing while it is idle.

### Nine stages is not nine services

Each stage is a job that must be done. It is not a service you must deploy. On day one, most stages are a module in one application.

| Stage | What I run on day one |
| --- | --- |
| 01 Client | The web app |
| 02 API gateway and identity | Auth and rate limits in the app, with a free CDN tier in front |
| 03 Agent orchestration | The harness from this article, with durable steps in Postgres |
| 04A Model gateway | One function every model call goes through: routing, fallback, budget, log |
| 04B Context and data | Postgres with pgvector and graph tables |
| 05 Model inference | The provider's API |
| 06 Tools and execution | Tools as code in the app; MCP for tools shared across agents |
| 07 Security and guardrails | The five tool gates, plus input and output checks in the app |
| 08 Quality and observability | OpenTelemetry traces to one self-hosted tracer |
| 09 Continuous improvement | A golden-task suite in CI, grown from traced failures |

That is three things to deploy: the app, Postgres and the tracer. Every tool in the figure is a good answer once a stage outgrows its module. Add it when a measurement says so, because each one is another service to run, patch, secure and pay for.

## What to build first

If I were starting an agent for a business this week, this is the order I would follow.

1. **Write the ontology for one slice of the domain.** Five to fifteen types, their relationships and their states. One page.
2. **Build the tools from it.** Intent-scoped reads, a few explicit writes, and all five gates in code. Test them without any model.
3. **Write the smallest loop that works.** Caps set by the caller, checkpoints in Postgres, and tracing on from the start.
4. **Write ten golden tasks** and run them on every change. Add one for every bug you find.
5. **Add the memory tiers as you need them.** Hot state and checkpoints come first. Learned memory comes when users return, and the graph comes when questions cross entities.
6. **Add routing, caching and smaller models** once real traffic shows where the cost is.
7. **Only then consider a second agent**, and only for a job the first one cannot do with better context.

For the wider system around the agent, my notes on [AI system design for developers](/writing/ai-system-design-for-developers) cover the other layers.

## The short version

The model reasons. Everything else is yours.

Memory is tiered, meaning is defined, tools are code, and the loop has limits.

Build those, and any good model will do.
