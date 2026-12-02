# electron/domains/knowledge/knowledge-store.cjs: symbols

[Atlas](<../../../../../README.md>) / [Knowledge indexing and source access](<../../../../../modules/knowledge.md>) / [electron/domains/knowledge/knowledge-store.cjs:1](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/knowledge/knowledge-store.cjs](<knowledge-store.cjs.md#s-161d775acbcf7375>) (Module)
- [publicState](<knowledge-store.cjs.md#s-a74504342648d0da>) (FunctionDeclaration)
- [readKnowledgeIndex](<knowledge-store.cjs.md#s-7395d24d20646c7a>) (FunctionDeclaration)
- [validateKnowledgeIndex](<knowledge-store.cjs.md#s-82f2f84482bd8c4d>) (FunctionDeclaration)
- [validateKnowledgeIndex.&lt;anonymous@41:22&gt;](<knowledge-store.cjs.md#s-0ba62cc7dcf416a0>) (ArrowFunction)
- [validateKnowledgeIndex.&lt;anonymous@45:35&gt;](<knowledge-store.cjs.md#s-79800a4788d6d5bd>) (ArrowFunction)
- [saveKnowledgeIndex](<knowledge-store.cjs.md#s-29d59ad484db0926>) (FunctionDeclaration)
- [saveKnowledgeIndex.writeIndex](<knowledge-store.cjs.md#s-45acb8de03a75926>) (FunctionExpression)
- [deleteKnowledgeIndex](<knowledge-store.cjs.md#s-f40976755dc58de2>) (FunctionDeclaration)
- [deleteKnowledgeIndex.removeIndex](<knowledge-store.cjs.md#s-3670626750f80bbb>) (FunctionExpression)
- [resolveKnowledgeCarousel](<knowledge-store.cjs.md#s-98fa0b84abd08bc3>) (FunctionDeclaration)
- [resolveKnowledgeCarousel.&lt;anonymous@121:14&gt;](<knowledge-store.cjs.md#s-081b0fba4e892f72>) (ArrowFunction)
- [resolveKnowledgeCarousel.&lt;anonymous@122:11&gt;](<knowledge-store.cjs.md#s-7a6546411327fb95>) (ArrowFunction)
- [previewKnowledgeSource](<knowledge-store.cjs.md#s-f5a258117f2bc1c2>) (FunctionDeclaration)
- [previewKnowledgeSource.previewSource](<knowledge-store.cjs.md#s-4291ad6c43deafce>) (FunctionExpression)
- [saveKnowledgeNote](<knowledge-store.cjs.md#s-7d0e66742f83a900>) (FunctionDeclaration)
- [saveKnowledgeNote.saveSourceNote](<knowledge-store.cjs.md#s-5138d1a0fb5520db>) (FunctionExpression)
- [saveKnowledgeNote.saveSourceNote.&lt;anonymous@154:23&gt;](<knowledge-store.cjs.md#s-be76b9bd6b7a2400>) (ArrowFunction)

<a id="s-161d775acbcf7375"></a>

## electron/domains/knowledge/knowledge-store.cjs

[electron/domains/knowledge/knowledge-store.cjs:1](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L1>) · Module · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 7.

- require — module-loader; [electron/domains/knowledge/knowledge-store.cjs:1](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L1>)
- require — module-loader; [electron/domains/knowledge/knowledge-store.cjs:2](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L2>)
- require — module-loader; [electron/domains/knowledge/knowledge-store.cjs:3](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L3>)
- require — module-loader; [electron/domains/knowledge/knowledge-store.cjs:7](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L7>)
- require — module-loader; [electron/domains/knowledge/knowledge-store.cjs:8](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L8>)
- require — module-loader; [electron/domains/knowledge/knowledge-store.cjs:9](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L9>)
- require — module-loader; [electron/domains/knowledge/knowledge-store.cjs:15](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L15>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:440](<../../../../../../../electron/backend-identity.test.cjs#L440>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-a74504342648d0da"></a>

## publicState

[electron/domains/knowledge/knowledge-store.cjs:18](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L18>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

Returns only logical editor state, excluding filesystem paths and internal serialization fields.

Purpose evidence: jsdoc.

Lexical owner: [electron/domains/knowledge/knowledge-store.cjs](<knowledge-store.cjs.md#s-161d775acbcf7375>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| record | any | compiler-inferred | required |

Returns: { sourceNotes?: any; draft: any; applied: any; menus: any; revision: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [readKnowledgeIndex](<knowledge-store.cjs.md#s-7395d24d20646c7a>) — [electron/domains/knowledge/knowledge-store.cjs:33](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L33>)
- [saveKnowledgeIndex.writeIndex](<knowledge-store.cjs.md#s-45acb8de03a75926>) — [electron/domains/knowledge/knowledge-store.cjs:87](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L87>)
- [saveKnowledgeIndex.writeIndex](<knowledge-store.cjs.md#s-45acb8de03a75926>) — [electron/domains/knowledge/knowledge-store.cjs:104](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L104>)
- [saveKnowledgeNote.saveSourceNote](<knowledge-store.cjs.md#s-5138d1a0fb5520db>) — [electron/domains/knowledge/knowledge-store.cjs:161](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L161>)

Unresolved / external call sites: 1.

- Array.isArray — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:24](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L24>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:440](<../../../../../../../electron/backend-identity.test.cjs#L440>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-7395d24d20646c7a"></a>

## readKnowledgeIndex

[electron/domains/knowledge/knowledge-store.cjs:31](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L31>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

Loads the logical index only for an existing entity; absent companion files resolve to an empty landing state.

Purpose evidence: jsdoc.

Exported as: readKnowledgeIndex ([electron/domains/knowledge/knowledge-store.cjs:1](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L1>)).

Lexical owner: [electron/domains/knowledge/knowledge-store.cjs](<knowledge-store.cjs.md#s-161d775acbcf7375>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [publicState](<knowledge-store.cjs.md#s-a74504342648d0da>) — [electron/domains/knowledge/knowledge-store.cjs:33](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L33>)
- [readRecord](<knowledge-source-access.cjs.md#s-9e369167fc59d0c0>) — [electron/domains/knowledge/knowledge-store.cjs:33](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L33>)

**Called by (statically resolved):**

- [&lt;anonymous@436:94&gt;.&lt;anonymous@437:11&gt;](<../../backend-identity.test.cjs.md#s-b22d9837c9fba43e>) — [electron/backend-identity.test.cjs:441](<../../../../../../../electron/backend-identity.test.cjs#L441>)
- [&lt;anonymous@510:103&gt;.&lt;anonymous@511:11&gt;](<../../backend-identity.test.cjs.md#s-67e95a58142f41f0>) — [electron/backend-identity.test.cjs:513](<../../../../../../../electron/backend-identity.test.cjs#L513>)
- [&lt;anonymous@636:111&gt;.&lt;anonymous@637:11&gt;](<../../backend-identity.test.cjs.md#s-34e6807c47a8a244>) — [electron/backend-identity.test.cjs:647](<../../../../../../../electron/backend-identity.test.cjs#L647>)
- [registerWorldViewIpc."knowledge-load"](<../../core/ipc/worldview-ipc.cjs.md#s-5a8f3387ecfc03c0>) — [electron/core/ipc/worldview-ipc.cjs:33](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L33>)
- [&lt;anonymous@99:86&gt;.&lt;anonymous@100:22&gt;](<knowledge-store.test.cjs.md#s-2254e617afdae1e8>) — [electron/domains/knowledge/knowledge-store.test.cjs:109](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L109>)
- [&lt;anonymous@99:86&gt;.&lt;anonymous@100:22&gt;](<knowledge-store.test.cjs.md#s-2254e617afdae1e8>) — [electron/domains/knowledge/knowledge-store.test.cjs:137](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L137>)
- [&lt;anonymous@99:86&gt;.&lt;anonymous@100:22&gt;](<knowledge-store.test.cjs.md#s-2254e617afdae1e8>) — [electron/domains/knowledge/knowledge-store.test.cjs:138](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L138>)
- [&lt;anonymous@99:86&gt;.&lt;anonymous@100:22&gt;](<knowledge-store.test.cjs.md#s-2254e617afdae1e8>) — [electron/domains/knowledge/knowledge-store.test.cjs:149](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L149>)
- [&lt;anonymous@206:99&gt;.&lt;anonymous@207:22&gt;](<knowledge-store.test.cjs.md#s-cc478fafacdf0e39>) — [electron/domains/knowledge/knowledge-store.test.cjs:256](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L256>)
- [&lt;anonymous@268:91&gt;.&lt;anonymous@269:22&gt;](<knowledge-store.test.cjs.md#s-b71288f91266f163>) — [electron/domains/knowledge/knowledge-store.test.cjs:278](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L278>)
- [&lt;anonymous@268:91&gt;.&lt;anonymous@269:22&gt;](<knowledge-store.test.cjs.md#s-b71288f91266f163>) — [electron/domains/knowledge/knowledge-store.test.cjs:279](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L279>)
- [&lt;anonymous@268:91&gt;.&lt;anonymous@269:22&gt;](<knowledge-store.test.cjs.md#s-b71288f91266f163>) — [electron/domains/knowledge/knowledge-store.test.cjs:288](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L288>)
- [&lt;anonymous@298:86&gt;.&lt;anonymous@299:22&gt;](<knowledge-store.test.cjs.md#s-8f63045c7618020e>) — [electron/domains/knowledge/knowledge-store.test.cjs:319](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L319>)
- [capture](<../../engines/backend-identity/identity-compiler.cjs.md#s-1f99e7da5df73158>) — [electron/engines/backend-identity/identity-compiler.cjs:153](<../../../../../../../electron/engines/backend-identity/identity-compiler.cjs#L153>)

Unresolved / external call sites: 1.

- readWorldViewChip — signature-only-candidate; [electron/domains/knowledge/knowledge-store.cjs:32](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L32>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:441](<../../../../../../../electron/backend-identity.test.cjs#L441>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:513](<../../../../../../../electron/backend-identity.test.cjs#L513>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:647](<../../../../../../../electron/backend-identity.test.cjs#L647>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:109](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L109>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:137](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L137>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:138](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L138>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:149](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L149>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:256](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L256>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:278](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L278>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:279](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L279>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:288](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L288>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:319](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L319>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:440](<../../../../../../../electron/backend-identity.test.cjs#L440>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-82f2f84482bd8c4d"></a>

## validateKnowledgeIndex

[electron/domains/knowledge/knowledge-store.cjs:37](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L37>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

Validates file assignments and parsed source declarations without external provider access.

Purpose evidence: jsdoc.

Exported as: validateKnowledgeIndex ([electron/domains/knowledge/knowledge-store.cjs:1](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L1>)).

Lexical owner: [electron/domains/knowledge/knowledge-store.cjs](<knowledge-store.cjs.md#s-161d775acbcf7375>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |
| draft | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parseKnowledgeIndex](<../indexing/knowledge-index.cjs.md#s-3df08f93105e7e65>) — [electron/domains/knowledge/knowledge-store.cjs:38](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L38>)

**Called by (statically resolved):**

- [registerWorldViewIpc."knowledge-validate"](<../../core/ipc/worldview-ipc.cjs.md#s-73865e0cab6f55d7>) — [electron/core/ipc/worldview-ipc.cjs:35](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L35>)
- [saveKnowledgeIndex.writeIndex](<knowledge-store.cjs.md#s-45acb8de03a75926>) — [electron/domains/knowledge/knowledge-store.cjs:85](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L85>)
- [&lt;anonymous@157:76&gt;.&lt;anonymous@158:22&gt;](<knowledge-store.test.cjs.md#s-23d6941eea8e5f65>) — [electron/domains/knowledge/knowledge-store.test.cjs:198](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L198>)

Unresolved / external call sites: 4.

- readWorldViewChip — signature-only-candidate; [electron/domains/knowledge/knowledge-store.cjs:39](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L39>)
- Map — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:40](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L40>)
- chip.sources.map — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:41](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L41>)
- component.sourceIds.forEach — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:45](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L45>)

**Related tests / acceptance harnesses:**

- [electron/domains/knowledge/knowledge-store.test.cjs:198](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L198>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:440](<../../../../../../../electron/backend-identity.test.cjs#L440>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-0ba62cc7dcf416a0"></a>

## validateKnowledgeIndex.&lt;anonymous@41:22&gt;

[electron/domains/knowledge/knowledge-store.cjs:41](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L41>) · ArrowFunction · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateKnowledgeIndex](<knowledge-store.cjs.md#s-82f2f84482bd8c4d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| source | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:440](<../../../../../../../electron/backend-identity.test.cjs#L440>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-79800a4788d6d5bd"></a>

## validateKnowledgeIndex.&lt;anonymous@45:35&gt;

[electron/domains/knowledge/knowledge-store.cjs:45](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L45>) · ArrowFunction · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateKnowledgeIndex](<knowledge-store.cjs.md#s-82f2f84482bd8c4d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| sourceId | any | compiler-inferred | required |
| index | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- assigned.get — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:46](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L46>)
- parsed.errors.push — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:48](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L48>)
- parsed.errors.push — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:53](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L53>)
- &#91;".png", ".jpg", ".jpeg"&#93;.includes — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:59](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L59>)
- source.extension.toLowerCase — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:59](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L59>)
- parsed.errors.push — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:61](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L61>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:440](<../../../../../../../electron/backend-identity.test.cjs#L440>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-29d59ad484db0926"></a>

## saveKnowledgeIndex

[electron/domains/knowledge/knowledge-store.cjs:71](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L71>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

Saves draft or applies a fully valid index atomically under the same queue as entity-source mutations. Conflicts reject without writes.

Purpose evidence: jsdoc.

Exported as: saveKnowledgeIndex ([electron/domains/knowledge/knowledge-store.cjs:1](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L1>)).

Lexical owner: [electron/domains/knowledge/knowledge-store.cjs](<knowledge-store.cjs.md#s-161d775acbcf7375>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |
| draft | any | compiler-inferred | required |
| revision | any | compiler-inferred | required |
| apply | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [fixture](<../../ai/agents/entity-agents.test.cjs.md#s-39743f661bbe6aa8>) — [electron/ai/agents/entity-agents.test.cjs:74](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L74>)
- [fixture](<../../backend-identity.test.cjs.md#s-3198c2fec87bc451>) — [electron/backend-identity.test.cjs:324](<../../../../../../../electron/backend-identity.test.cjs#L324>)
- [&lt;anonymous@510:103&gt;.&lt;anonymous@511:11&gt;](<../../backend-identity.test.cjs.md#s-67e95a58142f41f0>) — [electron/backend-identity.test.cjs:514](<../../../../../../../electron/backend-identity.test.cjs#L514>)
- [&lt;anonymous@636:111&gt;.&lt;anonymous@637:11&gt;](<../../backend-identity.test.cjs.md#s-34e6807c47a8a244>) — [electron/backend-identity.test.cjs:648](<../../../../../../../electron/backend-identity.test.cjs#L648>)
- [registerWorldViewIpc."knowledge-draft"](<../../core/ipc/worldview-ipc.cjs.md#s-3dee6a1417ec751b>) — [electron/core/ipc/worldview-ipc.cjs:34](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L34>)
- [registerWorldViewIpc."knowledge-apply"](<../../core/ipc/worldview-ipc.cjs.md#s-629b8787b3039fc4>) — [electron/core/ipc/worldview-ipc.cjs:36](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L36>)
- [&lt;anonymous@99:86&gt;.&lt;anonymous@100:22&gt;](<knowledge-store.test.cjs.md#s-2254e617afdae1e8>) — [electron/domains/knowledge/knowledge-store.test.cjs:116](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L116>)
- [&lt;anonymous@99:86&gt;.&lt;anonymous@100:22&gt;](<knowledge-store.test.cjs.md#s-2254e617afdae1e8>) — [electron/domains/knowledge/knowledge-store.test.cjs:125](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L125>)
- [&lt;anonymous@99:86&gt;.&lt;anonymous@100:22&gt;](<knowledge-store.test.cjs.md#s-2254e617afdae1e8>) — [electron/domains/knowledge/knowledge-store.test.cjs:140](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L140>)
- [&lt;anonymous@157:76&gt;.&lt;anonymous@158:22&gt;](<knowledge-store.test.cjs.md#s-23d6941eea8e5f65>) — [electron/domains/knowledge/knowledge-store.test.cjs:159](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L159>)
- [&lt;anonymous@157:76&gt;.&lt;anonymous@158:22&gt;](<knowledge-store.test.cjs.md#s-23d6941eea8e5f65>) — [electron/domains/knowledge/knowledge-store.test.cjs:175](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L175>)
- [&lt;anonymous@157:76&gt;.&lt;anonymous@158:22&gt;](<knowledge-store.test.cjs.md#s-23d6941eea8e5f65>) — [electron/domains/knowledge/knowledge-store.test.cjs:187](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L187>)
- [&lt;anonymous@157:76&gt;.&lt;anonymous@158:22&gt;](<knowledge-store.test.cjs.md#s-23d6941eea8e5f65>) — [electron/domains/knowledge/knowledge-store.test.cjs:192](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L192>)
- [&lt;anonymous@206:99&gt;.&lt;anonymous@207:22&gt;](<knowledge-store.test.cjs.md#s-cc478fafacdf0e39>) — [electron/domains/knowledge/knowledge-store.test.cjs:208](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L208>)
- [&lt;anonymous@268:91&gt;.&lt;anonymous@269:22&gt;](<knowledge-store.test.cjs.md#s-b71288f91266f163>) — [electron/domains/knowledge/knowledge-store.test.cjs:271](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L271>)
- [&lt;anonymous@268:91&gt;.&lt;anonymous@269:22&gt;](<knowledge-store.test.cjs.md#s-b71288f91266f163>) — [electron/domains/knowledge/knowledge-store.test.cjs:272](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L272>)
- [&lt;anonymous@268:91&gt;.&lt;anonymous@269:22&gt;](<knowledge-store.test.cjs.md#s-b71288f91266f163>) — [electron/domains/knowledge/knowledge-store.test.cjs:290](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L290>)
- [&lt;anonymous@298:86&gt;.&lt;anonymous@299:22&gt;](<knowledge-store.test.cjs.md#s-8f63045c7618020e>) — [electron/domains/knowledge/knowledge-store.test.cjs:300](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L300>)
- [main](<../../../scripts/acceptance/electron-backend-reset-smoke.cjs.md#s-648eff2573c5a425>) — [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>)
- [main](<../../../scripts/acceptance/electron-entity-runtime-live.cjs.md#s-3663b4aaa801fb5b>) — [scripts/acceptance/electron-entity-runtime-live.cjs:36](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L36>)

Unresolved / external call sites: 3.

- Buffer.byteLength — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:74](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L74>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:76](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L76>)
- withWorldViewMutation — signature-only-candidate; [electron/domains/knowledge/knowledge-store.cjs:77](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L77>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:74](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L74>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:324](<../../../../../../../electron/backend-identity.test.cjs#L324>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:514](<../../../../../../../electron/backend-identity.test.cjs#L514>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:648](<../../../../../../../electron/backend-identity.test.cjs#L648>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:116](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L116>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:125](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L125>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:140](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L140>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:159](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L159>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:175](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L175>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:187](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L187>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:192](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L192>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:208](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L208>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:271](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L271>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:272](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L272>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:290](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L290>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:300](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L300>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:36](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L36>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:440](<../../../../../../../electron/backend-identity.test.cjs#L440>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-45acb8de03a75926"></a>

## saveKnowledgeIndex.writeIndex

[electron/domains/knowledge/knowledge-store.cjs:77](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L77>) · FunctionExpression · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [saveKnowledgeIndex](<knowledge-store.cjs.md#s-29d59ad484db0926>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [readRecord](<knowledge-source-access.cjs.md#s-9e369167fc59d0c0>) — [electron/domains/knowledge/knowledge-store.cjs:79](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L79>)
- [validateKnowledgeIndex](<knowledge-store.cjs.md#s-82f2f84482bd8c4d>) — [electron/domains/knowledge/knowledge-store.cjs:85](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L85>)
- [publicState](<knowledge-store.cjs.md#s-a74504342648d0da>) — [electron/domains/knowledge/knowledge-store.cjs:87](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L87>)
- [writeTextAtomic](<../../core/persistence/json-store.cjs.md#s-eaf1fb4e46036574>) — [electron/domains/knowledge/knowledge-store.cjs:103](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L103>)
- [publicState](<knowledge-store.cjs.md#s-a74504342648d0da>) — [electron/domains/knowledge/knowledge-store.cjs:104](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L104>)
- [readRecord](<knowledge-source-access.cjs.md#s-9e369167fc59d0c0>) — [electron/domains/knowledge/knowledge-store.cjs:104](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L104>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- readWorldViewChip — signature-only-candidate; [electron/domains/knowledge/knowledge-store.cjs:78](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L78>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:81](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L81>)
- yaml.dump — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:98](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L98>)
- Buffer.byteLength — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:99](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L99>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:100](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L100>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:440](<../../../../../../../electron/backend-identity.test.cjs#L440>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-f40976755dc58de2"></a>

## deleteKnowledgeIndex

[electron/domains/knowledge/knowledge-store.cjs:109](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L109>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

Deletes only an existing Entity's companion Knowledge Index; repeated deletes are safe.

Purpose evidence: jsdoc.

Exported as: deleteKnowledgeIndex ([electron/domains/knowledge/knowledge-store.cjs:1](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L1>)).

Lexical owner: [electron/domains/knowledge/knowledge-store.cjs](<knowledge-store.cjs.md#s-161d775acbcf7375>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| entityId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@298:86&gt;.&lt;anonymous@299:22&gt;](<knowledge-store.test.cjs.md#s-8f63045c7618020e>) — [electron/domains/knowledge/knowledge-store.test.cjs:316](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L316>)
- [&lt;anonymous@298:86&gt;.&lt;anonymous@299:22&gt;](<knowledge-store.test.cjs.md#s-8f63045c7618020e>) — [electron/domains/knowledge/knowledge-store.test.cjs:326](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L326>)
- [&lt;anonymous@298:86&gt;.&lt;anonymous@299:22&gt;](<knowledge-store.test.cjs.md#s-8f63045c7618020e>) — [electron/domains/knowledge/knowledge-store.test.cjs:327](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L327>)
- [WorldViewService.removeEntity](<../worldview/services/WorldViewService.cjs.md#s-b52758d298009f14>) — [electron/domains/worldview/services/WorldViewService.cjs:69](<../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L69>)

Unresolved / external call sites: 1.

- withWorldViewMutation — signature-only-candidate; [electron/domains/knowledge/knowledge-store.cjs:110](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L110>)

**Related tests / acceptance harnesses:**

- [electron/domains/knowledge/knowledge-store.test.cjs:316](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L316>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:326](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L326>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:327](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L327>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:440](<../../../../../../../electron/backend-identity.test.cjs#L440>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-3670626750f80bbb"></a>

## deleteKnowledgeIndex.removeIndex

[electron/domains/knowledge/knowledge-store.cjs:110](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L110>) · FunctionExpression · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [deleteKnowledgeIndex](<knowledge-store.cjs.md#s-f40976755dc58de2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [deleteKnowledgeRecord](<knowledge-source-access.cjs.md#s-0f864e45cb803b0d>) — [electron/domains/knowledge/knowledge-store.cjs:112](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L112>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- readWorldViewChip — signature-only-candidate; [electron/domains/knowledge/knowledge-store.cjs:111](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L111>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:440](<../../../../../../../electron/backend-identity.test.cjs#L440>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-98fa0b84abd08bc3"></a>

## resolveKnowledgeCarousel

[electron/domains/knowledge/knowledge-store.cjs:117](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L117>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

Resolves one applied named carousel using stable entity/group IDs. Never processes its sources.

Purpose evidence: jsdoc.

Exported as: resolveKnowledgeCarousel ([electron/domains/knowledge/knowledge-store.cjs:1](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L1>)).

Lexical owner: [electron/domains/knowledge/knowledge-store.cjs](<knowledge-store.cjs.md#s-161d775acbcf7375>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |
| carouselId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [readRecord](<knowledge-source-access.cjs.md#s-9e369167fc59d0c0>) — [electron/domains/knowledge/knowledge-store.cjs:119](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L119>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- readWorldViewChip — signature-only-candidate; [electron/domains/knowledge/knowledge-store.cjs:118](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L118>)
- record.menus .flatMap((menu) =&gt; menu.carousels ?? &#91;&#93;) .find — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:120](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L120>)
- record.menus .flatMap — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:120](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L120>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:124](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L124>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:440](<../../../../../../../electron/backend-identity.test.cjs#L440>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-081b0fba4e892f72"></a>

## resolveKnowledgeCarousel.&lt;anonymous@121:14&gt;

[electron/domains/knowledge/knowledge-store.cjs:121](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L121>) · ArrowFunction · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [resolveKnowledgeCarousel](<knowledge-store.cjs.md#s-98fa0b84abd08bc3>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| menu | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:440](<../../../../../../../electron/backend-identity.test.cjs#L440>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-7a6546411327fb95"></a>

## resolveKnowledgeCarousel.&lt;anonymous@122:11&gt;

[electron/domains/knowledge/knowledge-store.cjs:122](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L122>) · ArrowFunction · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [resolveKnowledgeCarousel](<knowledge-store.cjs.md#s-98fa0b84abd08bc3>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| item | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:440](<../../../../../../../electron/backend-identity.test.cjs#L440>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-f5a258117f2bc1c2"></a>

## previewKnowledgeSource

[electron/domains/knowledge/knowledge-store.cjs:129](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L129>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

Reads a referenced original through guarded viewers.

Purpose evidence: jsdoc.

Exported as: previewKnowledgeSource ([electron/domains/knowledge/knowledge-store.cjs:1](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L1>)).

Lexical owner: [electron/domains/knowledge/knowledge-store.cjs](<knowledge-store.cjs.md#s-161d775acbcf7375>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |
| sourceId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [resolveKnowledgeSource](<knowledge-source-access.cjs.md#s-533d0fd9803550f8>) — [electron/domains/knowledge/knowledge-store.cjs:130](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L130>)

**Called by (statically resolved):**

- [registerWorldViewIpc."knowledge-preview"](<../../core/ipc/worldview-ipc.cjs.md#s-81ac28b719a8d551>) — [electron/core/ipc/worldview-ipc.cjs:37](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L37>)
- [&lt;anonymous@206:99&gt;.&lt;anonymous@207:22&gt;](<knowledge-store.test.cjs.md#s-cc478fafacdf0e39>) — [electron/domains/knowledge/knowledge-store.test.cjs:226](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L226>)
- [&lt;anonymous@206:99&gt;.&lt;anonymous@207:22&gt;](<knowledge-store.test.cjs.md#s-cc478fafacdf0e39>) — [electron/domains/knowledge/knowledge-store.test.cjs:243](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L243>)
- [&lt;anonymous@206:99&gt;.&lt;anonymous@207:22&gt;](<knowledge-store.test.cjs.md#s-cc478fafacdf0e39>) — [electron/domains/knowledge/knowledge-store.test.cjs:247](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L247>)
- [&lt;anonymous@206:99&gt;.&lt;anonymous@207:22&gt;](<knowledge-store.test.cjs.md#s-cc478fafacdf0e39>) — [electron/domains/knowledge/knowledge-store.test.cjs:252](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L252>)
- [&lt;anonymous@206:99&gt;.&lt;anonymous@207:22&gt;](<knowledge-store.test.cjs.md#s-cc478fafacdf0e39>) — [electron/domains/knowledge/knowledge-store.test.cjs:261](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L261>)

Unresolved / external call sites: 4.

- path.extname(source.sourceRef).toLowerCase — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:131](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L131>)
- path.extname — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:131](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L131>)
- path.basename — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:132](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L132>)
- withWorldViewMutation — signature-only-candidate; [electron/domains/knowledge/knowledge-store.cjs:133](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L133>)

**Related tests / acceptance harnesses:**

- [electron/domains/knowledge/knowledge-store.test.cjs:226](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L226>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:243](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L243>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:247](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L247>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:252](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L252>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:261](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L261>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:440](<../../../../../../../electron/backend-identity.test.cjs#L440>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-4291ad6c43deafce"></a>

## previewKnowledgeSource.previewSource

[electron/domains/knowledge/knowledge-store.cjs:133](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L133>) · FunctionExpression · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [previewKnowledgeSource](<knowledge-store.cjs.md#s-f5a258117f2bc1c2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [resolveKnowledgeSource](<knowledge-source-access.cjs.md#s-533d0fd9803550f8>) — [electron/domains/knowledge/knowledge-store.cjs:134](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L134>)
- [readVaultPreview](<../universe/vault-service.cjs.md#s-99bf52d0ee2a836e>) — [electron/domains/knowledge/knowledge-store.cjs:135](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L135>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:440](<../../../../../../../electron/backend-identity.test.cjs#L440>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-7d0e66742f83a900"></a>

## saveKnowledgeNote

[electron/domains/knowledge/knowledge-store.cjs:140](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L140>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

Saves bounded human notes in the existing entity companion using revision checks and current source authorization. No source file is written.

Purpose evidence: jsdoc.

Exported as: saveKnowledgeNote ([electron/domains/knowledge/knowledge-store.cjs:1](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L1>)).

Lexical owner: [electron/domains/knowledge/knowledge-store.cjs](<knowledge-store.cjs.md#s-161d775acbcf7375>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |
| sourceId | any | compiler-inferred | required |
| text | any | compiler-inferred | required |
| revision | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@436:94&gt;.&lt;anonymous@437:11&gt;](<../../backend-identity.test.cjs.md#s-b22d9837c9fba43e>) — [electron/backend-identity.test.cjs:444](<../../../../../../../electron/backend-identity.test.cjs#L444>)
- [registerWorldViewIpc."knowledge-note"](<../../core/ipc/worldview-ipc.cjs.md#s-58b3bbfe11c14d67>) — [electron/core/ipc/worldview-ipc.cjs:29](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L29>)

Unresolved / external call sites: 2.

- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:142](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L142>)
- withWorldViewMutation — signature-only-candidate; [electron/domains/knowledge/knowledge-store.cjs:143](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L143>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:444](<../../../../../../../electron/backend-identity.test.cjs#L444>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:440](<../../../../../../../electron/backend-identity.test.cjs#L440>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-5138d1a0fb5520db"></a>

## saveKnowledgeNote.saveSourceNote

[electron/domains/knowledge/knowledge-store.cjs:143](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L143>) · FunctionExpression · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [saveKnowledgeNote](<knowledge-store.cjs.md#s-7d0e66742f83a900>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [resolveKnowledgeSource](<knowledge-source-access.cjs.md#s-533d0fd9803550f8>) — [electron/domains/knowledge/knowledge-store.cjs:144](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L144>)
- [readRecord](<knowledge-source-access.cjs.md#s-9e369167fc59d0c0>) — [electron/domains/knowledge/knowledge-store.cjs:145](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L145>)
- [writeTextAtomic](<../../core/persistence/json-store.cjs.md#s-eaf1fb4e46036574>) — [electron/domains/knowledge/knowledge-store.cjs:160](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L160>)
- [publicState](<knowledge-store.cjs.md#s-a74504342648d0da>) — [electron/domains/knowledge/knowledge-store.cjs:161](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L161>)
- [readRecord](<knowledge-source-access.cjs.md#s-9e369167fc59d0c0>) — [electron/domains/knowledge/knowledge-store.cjs:161](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L161>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:147](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L147>)
- Array.isArray — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:150](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L150>)
- notes.filter — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:154](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L154>)
- yaml.dump — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:157](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L157>)
- Buffer.byteLength — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:158](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L158>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:159](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L159>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:440](<../../../../../../../electron/backend-identity.test.cjs#L440>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-be76b9bd6b7a2400"></a>

## saveKnowledgeNote.saveSourceNote.&lt;anonymous@154:23&gt;

[electron/domains/knowledge/knowledge-store.cjs:154](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L154>) · ArrowFunction · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [saveKnowledgeNote.saveSourceNote](<knowledge-store.cjs.md#s-5138d1a0fb5520db>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| note | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:440](<../../../../../../../electron/backend-identity.test.cjs#L440>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.
