---
title: Cross-platform authentication with OAuth 2.0
summary: An in-house authorization server with PKCE, consent and token rotation that detects reuse. Four alternatives weighed and one ADR.
tags: [OAuth 2.0, PKCE, ADR, phased migration]
order: 1
---

## The problem

Two platforms were integrated through a shared key, and the calling platform declared which user was acting. The receiving platform could neither verify that identity nor enforce the person's actual permissions. The key also never expired and had no scopes.

## Alternatives considered

- **An external identity provider:** it duplicated the user directory and meant migrating every login.
- **Exchanging tokens from a social provider:** it didn't work for users who sign in with a different provider.
- **Signing the declared identity:** it prevented forgery but still didn't authenticate the person.
- **A full OIDC library:** integrating it cost more than building the narrow surface that was needed.

## The decision

Turn the receiving platform into an OAuth 2.0 authorization server, documented in an ADR and built in phases:

- **Authorization Code + PKCE** with a consent screen for actions taken by people, and **Client Credentials** for automated processes. Automated actions are attributed to a system actor, never to a person.
- **Opaque tokens** stored only as hashes, so revocation is immediate.
- **Refresh-token rotation** with a grace window. Within that window, retries receive the same token pair, derived deterministically. If a stolen token is reused, the next rotation detects it and the whole token family is revoked.
- **On the client side:** PKCE, encrypted tokens at rest, and a *single-flight* refresh so concurrent requests don't step on each other.

## The migration

The old scheme is retired one integrator at a time, with a per-client switch and logs to confirm nothing still depends on it.
