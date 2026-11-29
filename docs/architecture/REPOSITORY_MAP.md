# Current repository map

This map follows the current source layout. See the [Code Atlas](../code-atlas/README.md) for generated file, symbol, dependency and IPC indexes.

```text
app/                         Next entry points and global styles
components/                  Shared application shell and navigation
features/
  worldview/                 WorldView canvas and Entity navigation
  entities/                  Entity editing and source assignment
  knowledge/                 Knowledge Cards and source previews
  workspace/                 Vault document workspace
  agents/                    Agent construction, assignments and chat
  chat/                      Conversation rendering and state hooks
  model-settings/            Provider and model settings
electron/
  main.cjs, preload.cjs       Electron composition and narrow bridge
  core/                      IPC validation, security and persistence
  domains/
    entity/                  Entity metadata, source links and connectors
    worldview/               WorldView membership and graph operations
    universe/                Vault browsing, settings and stations
    knowledge/               Knowledge Card and Backend Identity services
    indexing/                Applied index parser
  engines/backend-identity/  Sole retained Engine subsystem
  ai/                        Assigned chat, inference and provider adapters
scripts/                     Build, audit, acceptance and Code Atlas tooling
tests/integration/           Cross-module architecture checks
docs/                        Current guides and historical reports
```

The general Engine registry, package examples, provider packages, installer scripts, and their execution interfaces were removed. Backend Identity remains under its established source path and stores derived snapshots under `.engine/backend-identity` in a Universe. The Vault excludes `.engine` from user source browsing.