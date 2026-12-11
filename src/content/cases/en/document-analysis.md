---
title: 'AI document analysis: the model reads, the system decides'
summary: Per-file reading with LLMs and a verdict composed with deterministic rules. 100% precision and 96.9% recall in local testing.
tags: [LLMs, deterministic composition, idempotency, cost control, ground-truth evaluation]
order: 3
---

## The problem

Claims handlers checked by hand, file by file, whether the claimant had uploaded the required documents.

## The decision

The model **reads and describes** each file, and **the system composes the verdict** with deterministic rules. That keeps the result explainable, auditable and correctable without depending on the model. For example, when a handler re-requests a document, files uploaded before that request stop counting.

## How I built it

- One reading per file and a final composition step on the platform.
- **Fingerprints** of files and requirements, so a claim is re-analyzed only when something changed.
- A *debounce* that re-enqueues instead of dropping, so an upload is never left unanalyzed.
- Requests the verdict finds fulfilled close on their own, and emails to the claimant only ask for what is missing.
- A key decision: **the analysis doesn't move the claim**. The analysis produces a fact, and a rule in the automation engine decides what to do with it. That keeps the decision configurable and lets it be tested in shadow mode.

## How I measured it

I built a generator of test claims with known outcomes to measure accuracy before release.

## The outcome

In the latest local run (76 claims): **100% precision and 96.9% recall**, at roughly **USD 0.006 per file**, with a monthly budget cap and alerts when it runs out.
