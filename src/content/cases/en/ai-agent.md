---
title: An AI agent that proposes, and a person who decides
summary: Memory on the platform, guards against hallucinations, one-click proposals and per-claim cost caps.
tags: [AI agents, tool use, evidence guards, owned memory, human-in-the-loop]
order: 4
---

## The problem

A claim accumulates updates over weeks, and inconsistencies get lost across data, documents and changes.

## The design principle

*The model reasons; the platform keeps the memory, provides the data and executes the actions.*

## How I designed it

- **Memory on the platform, not at the provider.** Each analysis is a stateless session that receives the claim's current state. We chose this as a team after comparing it with keeping a live session at the provider: it is cheaper, more auditable and avoids provider lock-in.
- **Events are signals, not data.** An event wakes the agent, state is read from the database, and a fingerprint decides whether there is anything new to analyze.
- **Guards against hallucinations.** Every piece of evidence the model cites must exist in what it was sent. And every open observation needs an explicit verdict: the model forgetting something doesn't resolve it.
- **One-click proposals.** The agent proposes actions through custom tools, and the claims handler accepts or dismisses them.
- **Interchangeable provider runtime.** Two runners behind the same interface: a custom tool-use loop on the Messages API, which is the one in use, and the provider's managed agents as an alternative.
- **Bounded cost.** The model was chosen through an upfront evaluation. There are per-claim caps (USD 0.50 or 20 analyses), and in testing each analysis cost between USD 0.003 and 0.011.

## Status

In testing, ahead of a pilot.
