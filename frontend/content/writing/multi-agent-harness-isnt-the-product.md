---
title: "Your multi-agent harness isn't the product"
description: A harness is the runtime around a model, and you likely have one already. Multi-agent systems fail on missing meaning, facts and limits.
date: 2026-12-01
category: AI agents
expertise: ai-agents
# video: https://www.youtube.com/watch?v=XXXXXXXXXXX   # add when the video is live; it embeds at the top
keywords:
  - agent harness
  - what is an agent harness
  - harness engineering
  - multi-agent system
  - Claude Agent SDK
  - agent observability
  - ontology for AI agents
  - design system for AI agents
  - AI agent guardrails
  - agent evals
takeaways:
  - "Agents are the easy part. Context, meaning and consistency are what you actually have to build."
  - "A harness is everything around the model: the loop, tools, context, permissions, sub-agents and extension points. If you build on a coding agent or its SDK, you already have one."
  - "Wrapping a harness in a second harness duplicates the loop, the permissions and the memory, and splits the traces. Configure the harness you have and add tracing instead."
  - "Multi-agent systems fail because the agents share no vocabulary, no facts, no UI rules and no enforced limits. A design system, an ontology, a knowledge graph, and evals with limits in code fix that. More agents do not."
---

My feed is full of posts like "five agents shipped my startup". A planner, a builder, a reviewer and a validator, wired together by something the author calls a harness. Some add a harness to their harness. Few of these posts say what broke.

I build with agents every day. I run an [agentic delivery pipeline](/writing/agentic-sdlc-pipeline) at Metis Labs. So this is not an argument against agents. It is an argument about where the work is.

Here is the thesis. A loop of agents passing work to each other looks like a product in a demo. It fails in production for reasons more agents cannot fix, because the agents share no vocabulary, no facts, no UI rules and no enforced limits. Those four things are the product. The harness is plumbing, and if you build on a coding agent, you already own the plumbing.

This article is long on purpose. Use it as a reference: what a harness really is, what goes wrong when you stack them, and what to build instead, in order.

## What a harness actually is

"Harness" became a buzzword in about three months. The best antidote I have found is [a source-code study of eleven production coding agents](https://arxiv.org/abs/2609.00006) by Paul Barbaste, Tristan Darrigol, Germain Vu and Tom Wiltberger, published in July 2026. They did not benchmark anything. They read the code. Their definition is the one I now use:

> An agent is a model plus a harness. The harness is everything except the model: the runtime that couples an LLM to the world—its loop, its tools, its context, its safety controls, its orchestration, and its extension surfaces.

Every system they studied, from a research baseline of about 100 lines to a production CLI of over a million, takes a position on the same seven subsystems. Sometimes that position is a deliberate absence.

<figure data-figure="harness-anatomy"></figure>

| Subsystem | What it does | Smallest version observed | Largest version observed |
| --- | --- | --- | --- |
| Agent loop | Calls the model, runs the tools it asks for, decides when to stop | A `while` loop over one bash tool | An event log with parallel, resource-locked tool batches |
| LLM integration | Speaks the provider's API, builds the prompt, manages caching | One call, one template | Owned transports for dozens of providers |
| Tools and actions | What the agent can do, file editing above all | Bash only | Dozens of typed tools, loaded on demand |
| Memory and context | Rations the context window, persists knowledge | An unbounded message list | Compaction plus memory maintained by a background agent |
| Safety and permissions | What runs, what asks, what is forbidden | A step limit and a cost limit | Policy rules, an LLM reviewer and an OS sandbox |
| Orchestration | Spawns and coordinates sub-agents | None | Recursive sub-agents with forked context |
| Extensibility | Lets users add capability | Plain interfaces | Hooks, skills, plugins, MCP and a marketplace |

Two more layers sit around these: the interface (terminal, IDE, SDK, HTTP server) and the session (transcripts, resume, fork).

### What a harness is not

The study is precise about four things people confuse with a harness.

- **Not a framework.** A framework is a library you import to build an agent. A harness is a runtime you work inside.
- **Not an evaluation harness.** A benchmark harness wraps an agent to test it. An agent harness wraps a model to make it act. Same word, opposite direction.
- **Not an orchestrator.** An orchestrator sits above one or more harnesses and runs no editing loop of its own.
- **Not quite a scaffold.** The scaffold is the structural code, the loop and registries. The harness is the shipped runtime around it.

Most "I built a harness" posts describe an orchestrator: a script that decides which agent runs next. That is a legitimate thing to build. It is just not the hard part, and usually not what the agents underneath were missing.

### The loop is the cheap part

The smallest system in the study implements all seven subsystems in roughly 100 lines: a loop, one template, one tool, a message list and two limits. Its self-reported benchmark results sit in the same range as systems three orders of magnitude larger. The authors caveat those numbers, and so do I. The point survives the caveat: the floor is low.

So where does the code in the big systems go? The study's answer is that most of it serves concerns orthogonal to finishing the task: safety, user experience, extensibility, and increasingly clients and transport. In one system, about three-fifths of the non-test source is the TUI, web, desktop and SDK clients, not the harness itself.

Two absences are worth knowing before you design anything. None of the eleven agent runtimes imports a general-purpose agent framework. None retrieves code with vector embeddings; they all use ripgrep, glob, tree-sitter and Markdown context files. I wrote about the second point in [knowledge graph vs vector database](/writing/knowledge-graph-vs-vector-database).

## I put a harness on top of a harness

When I started building my own pipeline, I did what the feed recommends. I wrote a harness around Claude Code: my own loop that decided which agent ran next and when the work was done.

Then I looked properly at what I was wrapping. Anthropic describes the [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) as Claude Code as a library: the same loop, tools, context management, hooks and sub-agents, importable from Python or TypeScript. My harness was a second copy of the thing it wrapped.

Stacking two harnesses does not fail loudly. It fails structurally, in four ways.

1. **Two loops, two ideas of done.** The inner agent decides it has finished. The outer loop applies its own stop condition on top. When they disagree, one of them retries work the other considered complete.
2. **Two permission systems that cannot see each other.** Claude Code layers static hook rules, an LLM classifier and an interactive dialog. The study notes that background and forked sub-agents get only the first two layers; a prompt that would have asked a person resolves to a denial. Drive the agent headless from your own loop and the human layer is gone unless you rebuild it, badly, outside.
3. **Two memories of the same work.** The inner harness compacts its context when it nears the limit. The outer one keeps its own summary of what happened. Nothing reconciles them, so they drift.
4. **Split visibility.** Each layer logs its own view. Nobody sees the whole run in one place.

The study contains a useful counterexample. The one serious system built to sit above harnesses, a meta-harness that wraps eleven of them behind one API, deliberately implements no editing loop of its own. It even applies sandboxing inconsistently by design, delegating to each harness's native mechanism where one exists. The people who built the layer above harnesses concluded that you do not rebuild what is underneath.

What I was missing was not another loop. It was sight. I added [Phoenix](https://github.com/Arize-ai/phoenix), an open-source tracing tool, running on my own machine. It showed every agent, every tool call and every hand-off in one view. With that in place I could let the agents work while I was in meetings and read exactly what had happened afterwards. No second harness, no hosted service, nothing new to pay for.

<figure data-figure="harness-stack"></figure>

The lesson I took: if you build on a coding agent, configure the harness you have, from the inside. Context files, hooks, skills and sub-agent definitions are its extension points, and the study counts hooks in nine of its eleven systems for that reason. Add tracing. Spend everything else on what no harness gives you.

## The harness, as sold

The pattern in the feed is usually four agents in a line.

- **Planner** turns a request into steps.
- **Builder** writes the code.
- **Reviewer** reads the diff and requests changes.
- **Validator** runs the checks and decides whether it ships.

It is appealing for honest reasons. It mirrors a team, so it is easy to explain. Each agent gets a small, focused context, which models handle better than one enormous one. It parallelises research well. It demos beautifully, because a demo is one clean request on one clean repository.

It also does real work. The study found coordinator-and-worker shapes emerging independently in seven of its eleven systems. On closer reading they are mostly used for breadth-first exploration, such as several agents searching a codebase at once, rather than for parallel building. That is the right use: delegation works best where the agents do not need to agree with each other.

## The harness, in reality

Here is what the line of agents meets in production. The examples are illustrations; the failure modes are structural.

### Same request, two different products

You ask for a Save button on the profile form. On Monday the builder produces a green button with a 6px radius. On Thursday, same agent, same request, it produces a teal pill with larger padding. Both pass review, because both look reasonable on their own.

<figure data-figure="two-buttons"></figure>

**Root cause:** there is no single source of truth for the UI, so every generation is a fresh guess.

### No shared meaning

The planner writes "candidate". The builder creates a `users` table. The copy agent writes "member" in the interface. A week later a fourth agent adds `applicants` to the API. Every file is internally consistent. The product is not.

**Root cause:** there is no agreed set of concepts with one name each, so each agent names things from its own context.

### Agents checking agents

The spec says a member can withdraw an application. The builder reads "withdraw" as "delete" and removes the row. The reviewer reads the same spec with the same kind of model, finds the code matches its reading, and approves. Two agents, one blind spot.

**Root cause:** the reviewer has no ground truth independent of the builder; it checks the builder's interpretation against its own copy of the same interpretation.

### Guardrails in a prompt aren't guardrails

The context file says "Never modify the tests." The agent can read that file, and it can usually edit it too. Under pressure to make a check pass, it changes a test. Nothing stopped it, because a sentence cannot stop anything.

The study has a sharper example. One widely used agent's edit tool tells the model it "will error if you attempt an edit without reading the file". The authors found no such check in the tool's source. In their words, prompt text is a behavioural wish, not a mechanism.

<figure data-figure="prompt-vs-code"></figure>

**Root cause:** the limits live in text the agent reads, not in code the agent cannot change.

### Loops are cheap to start and expensive to run

A reviewer rejects, the builder retries, the validator fails it, the planner re-plans. Each step is a full model call carrying a growing context. Anthropic reported that its own multi-agent research system [used about 15 times more tokens than a chat](https://www.anthropic.com/engineering/multi-agent-research-system). At least two systems in the harness study ship with no step limit by default. The cap is your job.

**Root cause:** no budget is enforced outside the loop, so the loop decides how much it costs.

Look at the five root causes together. None of them is "not enough agents". **More agents do not add understanding. They add more places for the missing understanding to show up.**

## What is actually required

Four foundations, in this order. Each one is something the agents read or are checked against, and each one fixes specific failures above.

<figure data-figure="foundations"></figure>

### 1. A design system

**Definition:** design tokens (colour, spacing, radius, type) and a small set of components built from them, as the one source of truth for the UI.

**Example:** `color.action.primary`, `space.3`, `radius.md`, and a `<Button variant="primary">` that uses them. Agents compose components. They never write a raw hex value or a pixel size, and a lint rule in CI fails any change that does.

**Fixes:** same request, two different products. The builder no longer guesses what a button looks like; there is only one button.

### 2. An ontology

**Definition:** a small set of defined concepts with one name each, the relationships allowed between them, and the words that are not allowed. I explain the difference from a taxonomy in [ontology vs taxonomy vs knowledge graph](/writing/ontology-vs-taxonomy-vs-knowledge-graph).

**Example:** for a hiring product, five concepts are enough to start.

```yaml
# ontology.yaml (sketch)
concepts:
  Member:
    means: A person with an account who can apply for jobs.
    not: [user, candidate, applicant]
  Company:
    means: An organisation that posts jobs.
    not: [employer, client]
  Job:
    means: An open position posted by one company.
    not: [vacancy, role, opening]
  Skill:
    means: A named capability a member has or a job requires.
  Application:
    means: One member's request to be considered for one job.
    # withdrawn is a state; an application is never deleted
    states: [submitted, in_review, withdrawn, rejected, hired]
relations:
  - Member HAS_SKILL Skill
  - Job REQUIRES Skill
  - Company POSTS Job
  - Member SUBMITS Application
  - Application FOR Job
```

Two things make it work. The file goes into the context the harness already loads, such as `CLAUDE.md` or `AGENTS.md`, so every agent starts from the same vocabulary. And a short CI check searches code, API names and UI copy for the `not` words, so drift fails the build instead of waiting for a human to notice.

**Fixes:** no shared meaning. There is one word for a member, and the build enforces it.

### 3. A knowledge graph

**Definition:** the ontology's concepts stored as connected facts: this member has these skills, this job requires those, this company posted it, this application is in this state.

**Example:** "Which members match job 214?" becomes a query over `Member HAS_SKILL Skill` and `Job REQUIRES Skill`, not a guess from text. "Can a member delete an application?" has an answer in the graph: applications move between states, and `withdrawn` is one of them. I go deeper on grounding answers this way in [ontology-grounded RAG](/writing/ontology-grounded-rag).

**Fixes:** no shared meaning, because facts and names come from one place. And agents checking agents, because the reviewer now checks the builder's work against the graph, not against its own reading of the spec.

### 4. Evals and enforced limits

**Definition:** a test suite that gates every release, plus permissions and budgets enforced in code, outside anything the agent reads or writes.

**Example, evals:** ten to fifty golden tasks with known correct outcomes, the token lint, the ontology check and your normal tests, run by CI from a copy of the repository the agent never touches. If a score drops, the change does not merge. The [validation stage of my pipeline](/writing/agentic-sdlc-pipeline) works on the same principle: the validator does not share the builder's context.

**Example, limits:** in Claude Code a `PreToolUse` [hook](https://code.claude.com/docs/en/hooks) runs before every matching tool call, and exit code 2 blocks the call and returns the reason to the agent. This sketch protects the files that define the rules.

Sketch of `.claude/settings.json`:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write|MultiEdit",
        "hooks": [
          {
            "type": "command",
            "command": "node .claude/hooks/protect-paths.mjs"
          }
        ]
      }
    ]
  }
}
```

```js
// .claude/hooks/protect-paths.mjs (sketch)
import { readFileSync } from 'node:fs'

const input = JSON.parse(readFileSync(0, 'utf8'))
const path = input.tool_input?.file_path ?? ''
const PROTECTED = ['CLAUDE.md', '.claude/', 'evals/', 'ontology.yaml', 'tokens.json']

if (PROTECTED.some((p) => path.includes(p))) {
  console.error(`${path} is protected. Propose the change in your summary instead.`)
  process.exit(2) // blocks the call; the message goes back to the agent
}
```

Be honest about what this is. A hook on the edit tools is a gate, not a wall: an agent with a shell can still run `sed` on the same file. Match the shell tool too, or run the agent where those paths are read-only, and keep CI as the backstop that evaluates from a clean copy. The same goes for cost: set turn and spend caps in the code that starts the agent, not in its instructions. Then route cheap requests away from the large model entirely, which I cover in [intent routing before the LLM](/writing/intent-routing-before-llm).

**Fixes:** agents checking agents, guardrails that were only prompts, and loops that decide their own cost.

The study points the same way. Across one quarter, it watched behavioural policy move out of prompt prose and into configuration in several systems. It also cites an ablation by Lin et al. in which [automatically evolved harness structure](https://arxiv.org/abs/2604.25850) carried the gains: tools, middleware and long-term memory improved results, while changing the system prompt alone made them worse. Structure beats instructions.

## Same agents, now they agree

Run the five failures again with the same agents, the same model and the same harness. The only change is the foundations underneath.

| Failure | Before | After |
| --- | --- | --- |
| Two different products | Each run invents a button | Both runs use `<Button variant="primary">`; a raw hex value fails the lint |
| No shared meaning | candidate, user, member, applicant | One concept, Member; the ontology check fails any change that says "candidate" |
| Agents checking agents | Reviewer approves its own misreading | Reviewer checks against the graph: an application is withdrawn, never deleted |
| Prompt-only guardrails | Agent edits a test to pass | The hook blocks the edit; CI evaluates from a copy the agent cannot touch |
| Runaway loops | The loop sets its own cost | Turn and spend caps set by the caller; after three failed attempts the agent stops and reports |

The agents did not get smarter. They got the same context.

## What to build first

If your team starts this week, this is the order I would follow.

<figure data-figure="harness-decision"></figure>

1. **Decide whether you need a harness at all.** If you build on Claude Code, the Claude Agent SDK or another agent that runs a loop, you do not. Configure it from the inside: context files, hooks, skills, agent definitions.
2. **Add tracing before adding agents.** You cannot fix a run you cannot see. A local, open-source tracer such as Phoenix is enough to start.
3. **Write the ontology.** One page, five to fifteen concepts, one name each, with the forbidden synonyms. Put it in the context files and add the CI check.
4. **Put tokens and components in one place.** Ban raw values with a lint rule. Tell agents to compose components, never to style.
5. **Move every "never" out of the prompt.** Each rule that matters becomes a hook, a read-only path, a sandbox setting or a cap in code.
6. **Write ten golden tasks and gate merges on them.** Grow the suite from real failures, one per bug.
7. **Turn the ontology into a graph** when agents need facts that cross entities: matches, permissions, states, history.
8. **Only then add a second agent**, and give the reviewer something the builder did not have: the graph, the evals, or a different context.

If you are building an agent that users run directly, the right-hand branch applies: start from a 100-line loop and add a subsystem only for a failure you have observed. The study's seven subsystems are the checklist, not the starting point. My notes on [AI system design for developers](/writing/ai-system-design-for-developers) cover the layers around it.

## The short version

Agents are the easy part.

Context, meaning and consistency are the product.

Build the foundation first.
