# Orbistry

A local first workspace for WorldView Entities, Knowledge Cards, source files, and configurable Agents.

## Current behavior

- **WorldView** manages Entities, relationships, source associations, and Knowledge Cards.
- **Knowledge Cards** index assigned local sources and show the supported document, image, PDF, and CSV views.
- **Backend Identity** compiles an Entity's applied index into attributed, locally stored snapshots and searchable chunks. Open **See Backend Identity** from an Entity's menu. Compilation does not execute operations.
- **Assigned Agents** retain their definitions, construction interface, provider settings, scoped chat, history, and Entity Knowledge access.
- The general Engine package registry, package execution, finance, Excel preview, and Engine configuration interfaces have been removed. Backend Identity remains as the sole Engine-related subsystem.
- Supported model providers include Ollama, OpenRouter, Gemini, and NVIDIA NIM.

## Development

Use Node.js 22.18 or newer on Windows:

```powershell
npm ci
npm run dev
npm run typecheck
npm test
npm run build
```

`npm run build` creates the static web export and Electron application assets. `npm start` opens Electron.

## Data and privacy

Vault originals and Entity source associations remain independent of derived Backend Identity snapshots. Backend Identity data is stored under the reserved `.engine/backend-identity` path inside a Universe and is excluded from Vault source browsing. Provider requests are made through the selected provider adapter; credentials remain in the Electron main process and encrypted profile storage.

## Documentation

- [Documentation index](docs/README.md)
- [Knowledge Card indexing](docs/worldview/INDEXING.md)
- [Backend Identity guide](docs/worldview/packages/backend-identity-v1.md)
- [Current architecture](docs/architecture/README.md)