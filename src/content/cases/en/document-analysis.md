---
title: 'AI document analysis: the model reads, the system decides'
summary: Per-file reading with LLMs and a verdict composed with deterministic rules, measured against a test set with known outcomes.
tags: [LLMs, deterministic composition, idempotency, ground-truth evaluation]
order: 3
---

## The problem

Checking whether someone had uploaded every required document meant reviewing by hand, file by file.

## The decision

The model **reads and describes** each file, and **the system composes the verdict** with deterministic rules. That keeps the result explainable, auditable and correctable without depending on the model. For example, when a document is requested again, files uploaded before that request stop counting.

## How it's built

- One reading per file and a final composition step on the platform.
- **Fingerprints** of files and requirements, so a submission is re-analyzed only when something changed.
- A *debounce* that re-enqueues instead of dropping, so an upload is never left unanalyzed.
- Requests the verdict finds fulfilled close on their own, and notifications only ask for what is missing.
- A key decision: **the analysis doesn't change any state**. It produces a fact, and a rule in the automation engine decides what to do with it. That keeps the decision configurable and lets it be tested in shadow mode.

## How it's measured

A generator of test cases with known outcomes makes it possible to measure precision and recall before every change, instead of eyeballing it.
