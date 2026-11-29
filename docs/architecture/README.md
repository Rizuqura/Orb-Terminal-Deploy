# Current application architecture

Orbistry is a static Next.js renderer hosted by Electron. `app/page.tsx` mounts `components/app-shell.tsx`. The Electron entry is `electron/main.cjs`; renderer access goes through the explicit operations in `electron/preload.cjs` and validated IPC handlers. Production has no Next.js API server.

## WorldView, sources and Knowledge

WorldView owns Entity selection, relationships and Knowledge Card navigation. Entity/source records and original Vault files have separate storage responsibilities. Knowledge Card indexes reference assigned local sources and are parsed by `electron/domains/indexing/knowledge-index.cjs`.

Backend Identity is the only retained Engine subsystem. Its implementation is under `electron/engines/backend-identity/`; it compiles local, attributed snapshots and chunks for an Entity's applied index. Its store lives at `<Universe>/.engine/backend-identity` and is excluded from Vault browsing. It has no package registry, provider integration or operation execution. See the [Backend Identity guide](../worldview/packages/backend-identity-v1.md).

## Assigned Agents and providers

Agent definitions and construction are stored independently of assignments. Assigned chat is scoped to one Entity and uses the host's authorization boundary for Knowledge retrieval and Backend Identity refresh. Model inference remains optional and uses the configured provider adapter.

The general Engine registry, package installers, external package execution, Yahoo finance integration, Excel preview service and Engine settings have been removed. Legacy Agent graphs containing Engine nodes are rejected by construction validation.

## Verification

Run `npm run audit:architecture`, `npm run typecheck`, `npm test`, and `npm run build`. Focused desktop flows are available through the package scripts, including `npm run test:identity:electron` and `npm run test:entity-agents:electron`.