---
title: An AI agent that proposes, and a person who decides
summary: Memory on the platform, guards against hallucinations, one-click proposals and an interchangeable provider.
tags: [AI agents, tool use, evidence guards, owned memory, human-in-the-loop]
order: 4
---

## The problem

A case file accumulates updates over weeks, and inconsistencies get lost across data, documents and changes.

## The design principle

*The model reasons; the platform keeps the memory, provides the data and executes the actions.*

## How it's designed

- **Memory on the platform, not at the provider.** Each analysis is a stateless session that receives the file's current state. Compared with keeping a live session at the provider, it is more auditable and avoids lock-in.
- **Events are signals, not data.** An event wakes the agent, state is read from the database, and a fingerprint decides whether there is anything new to analyze.
- **Guards against hallucinations.** Every piece of evidence the model cites must exist in what it was sent. And every open observation needs an explicit verdict: the model forgetting something doesn't resolve it.
- **One-click proposals.** The agent proposes actions through custom tools, and a person accepts or dismisses them.
- **Interchangeable provider runtime.** Two runners behind the same interface: a custom tool-use loop and the provider's managed agents.
- **Cost bounded by design.** The model is chosen through an upfront evaluation, and each case file has caps on spend and on the number of analyses.
