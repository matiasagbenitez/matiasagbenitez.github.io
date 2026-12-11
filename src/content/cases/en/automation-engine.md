---
title: An automation engine that runs in shadow mode first
summary: Configurable rules without code, shadow runs before going live, leases with fencing and human-in-the-loop waits.
tags: [event-driven architecture, leases & fencing, idempotency, shadow mode, human-in-the-loop]
order: 2
---

## The problem

Each customer of the platform wanted different rules for its workflows: what to do when a document arrives, when to change a status, when to wait for a person. Hard-coding every variant doesn't scale.

## The decision

Split the system in two. On one side, **capabilities that produce facts** about domain entities. On the other, **an engine that decides what to do with those facts**, configurable without code.

## How it's built

- **Before touching anything**, an initial stage of characterization tests as a safety net.
- **Shadow mode:** every rule first runs with no side effects and records what it *would have done*. Only once the result is convincing does it go live.
- **Concurrency with leases and fencing:** a worker claims a run for a bounded time, and every write checks that the lease is still its own. If a process hangs, another picks the run up without duplicating effects.
- **Human-in-the-loop waits:** a run can pause for a decision. Continue or discard is resolved with a conditional update, so only one of the two can win.
- **Operational control:** a kill switch read on every message, a simulator to test rules, and a visual console to configure them.
- **Documented decisions:** one ADR per decision that is costly to reverse, such as persistence, actor and permissions, live execution and human waits.
