---
title: Cross-platform authentication with OAuth 2.0
summary: An in-house authorization server with PKCE, consent and token rotation that detects reuse. Four alternatives weighed and one ADR.
tags: [OAuth 2.0, PKCE, ADR, phased migration]
order: 1
---

## The problem

Two in-house platforms were integrated through a shared key per customer, and the calling platform declared which user was acting. The receiving platform could neither verify that identity nor enforce the person's actual permissions. The key also never expired and had no scopes.

## Alternatives considered

- **An external identity provider:** it duplicated the user directory and meant migrating every login.
- **Exchanging Google tokens:** it didn't work for users who sign in with Microsoft.
- **Signing the declared identity:** it prevented forgery but still didn't authenticate the person.
- **A full OIDC library:** integrating it cost more than building the narrow surface we needed.

## The decision

Turn the receiving platform into an OAuth 2.0 authorization server. I documented it in an ADR and built it in phases:

- **Authorization Code + PKCE** with a consent screen for actions taken by people, and per-company **Client Credentials** for automated processes. Automated actions are attributed to a system actor, never to a person.
- **Opaque tokens** stored only as hashes, so revocation is immediate.
- **Refresh-token rotation** with a 60-second grace window. Within that window, retries receive the same token pair, derived deterministically. If a stolen token is reused, the next rotation detects it and the whole token family is revoked.
- **On the client side:** PKCE, encrypted tokens at rest, and a *single-flight* refresh so concurrent requests don't step on each other.

## The outcome

The old scheme was retired company by company with a per-client switch, using logs to confirm nothing still depended on it.
