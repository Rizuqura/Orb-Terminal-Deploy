# Current module ownership

This page summarizes current responsibilities. The [Code Atlas](../code-atlas/README.md) is generated from the current repository and contains the detailed file, symbol, dependency and IPC indexes.

| Area | Owner | Responsibility |
| --- | --- | --- |
| Portal | `app/`, `components/`, `features/` | WorldView, Knowledge Cards, Agent UI, conversations and settings. Privileged operations go through the desktop bridge. |
| Electron composition | `electron/main.cjs`, `electron/preload.cjs`, `electron/core/` | Service composition, narrow IPC, input validation and desktop security. |
| WorldView / Entity | `electron/domains/entity/`, `electron/domains/worldview/` | Entity identity, source associations, WorldView membership and connectors. |
| Vault / source access | `electron/domains/universe/`, `electron/domains/knowledge/knowledge-source-access.cjs` | Original files, guarded source reads and controlled browsing. |
| Indexing / Knowledge | `electron/domains/indexing/`, `electron/domains/knowledge/knowledge-store.cjs` | Applied local source declarations, Knowledge Card persistence and previews. |
| Backend Identity | `electron/engines/backend-identity/`, `electron/domains/knowledge/backend-identity-service.cjs` | Offline compilation, snapshots, attributed chunks and scoped local retrieval. This is the only retained Engine subsystem. |
| Assigned Agents | `electron/ai/agents/`, `features/agents/` | Agent definitions, assignments, scoped chat and construction interface. Agent chat has no Engine execution path. |
| Model providers | `electron/ai/providers/`, `electron/ai/llm-front-office/` | Optional model transport, provider settings and usage records. |

The removed Engine registry and provider packages are not part of the current architecture. Historical reports remain under `docs/worldview/reports/` as records of earlier implementations; they do not describe current availability.