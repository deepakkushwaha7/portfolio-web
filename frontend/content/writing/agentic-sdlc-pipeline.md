---
title: "Inside an agentic SDLC: from ticket to validated feature"
description: How an agentic software delivery pipeline is structured, where humans stay in the loop, and what it takes for agent-built features to pass client validation.
date: 2026-11-25
updated: 2026-11-25
category: AI-native engineering
readMinutes: 6
expertise: agentic-sdlc
keywords:
  - agentic SDLC
  - AI software delivery
  - Claude Code subagents
  - ticket to PR automation
takeaways:
  - An agentic SDLC assigns the stages between a ticket and a validated feature to AI agents.
  - "Metis Engine runs five stages: ticket, spec, agent build, generated QA and a validation agent."
  - 92–95% of the features it builds pass client validation, and delivery is 4–5× faster.
  - Tests are generated from the specification, and an independent agent validates the result before human review.
---

Giving every developer an AI assistant makes individuals faster and leaves the delivery process unchanged. Work still queues at specification, at review and at QA. The larger gain comes from treating delivery as a pipeline and asking which stages an agent can own.

Metis Engine, the pipeline I built at Metis Labs, runs five stages: ticket, spec, agent build, generated QA and a validation agent. Between 92 and 95 percent of the features it builds pass client validation, and delivery is four to five times faster than before. The structure matters more than any single tool in it.

## Stage one: the spec is the product

An agent builds what it is told. Vague tickets produce confident, wrong software. The first agent in the pipeline turns a ticket into a specification: the behaviour, the acceptance criteria, the edge cases and the parts of the system that may be touched. A person approves that document. It is the cheapest point at which to catch a misunderstanding.

## Stage two: building inside a constitution

The build agent works within an engineering constitution, a written set of rules for architecture boundaries, testing and the definition of done. It is the same document human engineers follow. Specialised subagents handle distinct concerns, each with its own context, which keeps prompts small and failures easy to trace.

## Stage three: QA generated from the spec

Tests are generated from the specification, not from the implementation. That distinction is the point. Tests written from the code confirm what the code does. Tests written from the spec confirm what was asked for.

## Stage four: an independent validator

A separate validation agent checks the result against the acceptance criteria. It did not write the code and does not share the builder’s context, so it has no stake in the build being right. Work that fails goes back to the build stage with the reasons attached. Only work that passes reaches a human reviewer.

## Where people stay

- Approving the spec before anything is built.
- Owning the constitution and the architecture.
- Reviewing merges, with attention on design and risk.
- Deciding what is worth building at all.

## What to measure

Lines of code and pull-request counts go up with any AI tooling and say little. The measures that matter are the pass rate at client validation and the lead time from ticket to accepted feature. If the first is high and the second is falling, the pipeline is working.

## What this changes for small projects

A pipeline like this changes the economics of small software. When specification, build and QA take days, a first version of a web or mobile product can be priced for a founder’s budget and still be reviewed by an experienced architect. That is the basis for the fixed-price builds I offer.
