# Retire the general Engine package system

**Status:** Accepted
**Date:** 2026-11-29

## Context

The Engine registry, package execution routes, provider packages and Embedded Engine UI were no longer required. Assigned Agent chat and its construction interface still need to remain available. Backend Identity remains the approved exception because it provides local, attributed Entity identity snapshots and Knowledge retrieval.

## Decision

Remove the general package registry, package discovery and installation, package execution, Engine-specific IPC and settings, and the embedded finance/Excel/image/tag package integrations. Preserve Backend Identity, WorldView, Entity management, Knowledge Cards, source associations, Agent definitions/construction/assignments, assigned chat, and supported model providers. Backend Identity capability discovery returns no executable capabilities; operation execution is disabled.

## Alternatives considered

- Retain the registry but hide its controls: rejected because execution and package configuration would remain embedded.
- Reconnect the registry to assigned Agent chat: rejected because it would restore the removed subsystem and change the requested product boundary.
- Remove Backend Identity with the general Engine system: rejected because the user explicitly retained it.

## Consequences

The app has no general-purpose package registry or external package execution path. Old Engine graph declarations are rejected by construction validation. Function-style finance source declarations are unsupported. Legacy assigned-session fields are stripped when sessions are read; historical files are not automatically deleted. Backend Identity remains local and read-only for operation purposes.

## Migration and verification

No Universe files or original sources are migrated or deleted by this repository cleanup. Legacy Engine data may remain in an existing Universe, but the application no longer registers or executes it. Verification covers the architecture contract, Assigned Agent chat and Backend Identity behavior, TypeScript validation, the production build, and the generated Code Atlas.