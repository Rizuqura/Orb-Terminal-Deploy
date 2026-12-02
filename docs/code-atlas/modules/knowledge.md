# Knowledge indexing and source access

[Atlas](<../README.md>) / [All symbols and callers/callees](<../symbols/knowledge.md>)

Parses applied index declarations and resolves authorized source references and editor state.

Owns: electron/knowledge-*.cjs. This ownership is editorial; source locations and import edges below are generated facts.

4 source files; 46 callable declarations; 0 contract declarations.

## Entry points and exported symbols

Candidates from compiler export tables and methods on exported classes. Registration, availability, authorization and runtime reachability must be checked separately.

| Symbol | Source | Kind |
| --- | --- | --- |
| [parseKnowledgeIndex](<../symbols/files/electron/domains/indexing/knowledge-index.cjs.md#s-3df08f93105e7e65>) | [electron/domains/indexing/knowledge-index.cjs:3](<../../../electron/domains/indexing/knowledge-index.cjs#L3>) | FunctionDeclaration |
| [readRecord](<../symbols/files/electron/domains/knowledge/knowledge-source-access.cjs.md#s-9e369167fc59d0c0>) | [electron/domains/knowledge/knowledge-source-access.cjs:24](<../../../electron/domains/knowledge/knowledge-source-access.cjs#L24>) | FunctionDeclaration |
| [resolveKnowledgeSource](<../symbols/files/electron/domains/knowledge/knowledge-source-access.cjs.md#s-533d0fd9803550f8>) | [electron/domains/knowledge/knowledge-source-access.cjs:82](<../../../electron/domains/knowledge/knowledge-source-access.cjs#L82>) | FunctionDeclaration |
| [deleteKnowledgeRecord](<../symbols/files/electron/domains/knowledge/knowledge-source-access.cjs.md#s-0f864e45cb803b0d>) | [electron/domains/knowledge/knowledge-source-access.cjs:105](<../../../electron/domains/knowledge/knowledge-source-access.cjs#L105>) | FunctionDeclaration |
| [readKnowledgeIndex](<../symbols/files/electron/domains/knowledge/knowledge-store.cjs.md#s-7395d24d20646c7a>) | [electron/domains/knowledge/knowledge-store.cjs:31](<../../../electron/domains/knowledge/knowledge-store.cjs#L31>) | FunctionDeclaration |
| [validateKnowledgeIndex](<../symbols/files/electron/domains/knowledge/knowledge-store.cjs.md#s-82f2f84482bd8c4d>) | [electron/domains/knowledge/knowledge-store.cjs:37](<../../../electron/domains/knowledge/knowledge-store.cjs#L37>) | FunctionDeclaration |
| [saveKnowledgeIndex](<../symbols/files/electron/domains/knowledge/knowledge-store.cjs.md#s-29d59ad484db0926>) | [electron/domains/knowledge/knowledge-store.cjs:71](<../../../electron/domains/knowledge/knowledge-store.cjs#L71>) | FunctionDeclaration |
| [deleteKnowledgeIndex](<../symbols/files/electron/domains/knowledge/knowledge-store.cjs.md#s-f40976755dc58de2>) | [electron/domains/knowledge/knowledge-store.cjs:109](<../../../electron/domains/knowledge/knowledge-store.cjs#L109>) | FunctionDeclaration |
| [resolveKnowledgeCarousel](<../symbols/files/electron/domains/knowledge/knowledge-store.cjs.md#s-98fa0b84abd08bc3>) | [electron/domains/knowledge/knowledge-store.cjs:117](<../../../electron/domains/knowledge/knowledge-store.cjs#L117>) | FunctionDeclaration |
| [previewKnowledgeSource](<../symbols/files/electron/domains/knowledge/knowledge-store.cjs.md#s-f5a258117f2bc1c2>) | [electron/domains/knowledge/knowledge-store.cjs:129](<../../../electron/domains/knowledge/knowledge-store.cjs#L129>) | FunctionDeclaration |
| [saveKnowledgeNote](<../symbols/files/electron/domains/knowledge/knowledge-store.cjs.md#s-7d0e66742f83a900>) | [electron/domains/knowledge/knowledge-store.cjs:140](<../../../electron/domains/knowledge/knowledge-store.cjs#L140>) | FunctionDeclaration |

## Depends on

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Entity domain](<entity-domain.md>): 2 import sites; example [electron/domains/knowledge/knowledge-source-access.cjs:6](<../../../electron/domains/knowledge/knowledge-source-access.cjs#L6>).
- [Shared deterministic infrastructure](<shared.md>): 2 import sites; example [electron/domains/knowledge/knowledge-source-access.cjs:5](<../../../electron/domains/knowledge/knowledge-source-access.cjs#L5>).
- [Vault and stations](<vault.md>): 1 import sites; example [electron/domains/knowledge/knowledge-store.cjs:8](<../../../electron/domains/knowledge/knowledge-store.cjs#L8>).

## Depended on by

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Backend Identity](<identity.md>): 1 import sites; example [electron/engines/backend-identity/identity-compiler.cjs:11](<../../../electron/engines/backend-identity/identity-compiler.cjs#L11>).
- [WorldView domain aggregate](<worldview-domain.md>): 1 import sites; example [electron/domains/worldview/services/WorldViewService.cjs:9](<../../../electron/domains/worldview/services/WorldViewService.cjs#L9>).
- [WorldView desktop IPC](<worldview.md>): 1 import sites; example [electron/core/ipc/worldview-ipc.cjs:3](<../../../electron/core/ipc/worldview-ipc.cjs#L3>).

## Contracts

No TypeScript/Zod contract declaration indexed here. Function signatures and IPC contracts may still apply.

## Source inventory

| File | Role | Declarations |
| --- | --- | --- |
| [electron/domains/indexing/knowledge-index.cjs:1](<../../../electron/domains/indexing/knowledge-index.cjs#L1>) | production | 4 |
| [electron/domains/knowledge/knowledge-source-access.cjs:1](<../../../electron/domains/knowledge/knowledge-source-access.cjs#L1>) | production | 7 |
| [electron/domains/knowledge/knowledge-store.cjs:1](<../../../electron/domains/knowledge/knowledge-store.cjs#L1>) | production | 17 |
| [electron/domains/knowledge/knowledge-store.test.cjs:1](<../../../electron/domains/knowledge/knowledge-store.test.cjs#L1>) | test | 18 |
