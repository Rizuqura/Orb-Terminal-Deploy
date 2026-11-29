# electron/domains/knowledge/knowledge-store.cjs: symbols

[Atlas](<../../../../../README.md>) / [Knowledge indexing and source access](<../../../../../modules/knowledge.md>) / [electron/domains/knowledge/knowledge-store.cjs:1](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/knowledge/knowledge-store.cjs](<knowledge-store.cjs.md#s-161d775acbcf7375>) (Module)
- [publicState](<knowledge-store.cjs.md#s-05824c5cb2c50aee>) (FunctionDeclaration)
- [readKnowledgeIndex](<knowledge-store.cjs.md#s-4c0c3edfce30b184>) (FunctionDeclaration)
- [validateKnowledgeIndex](<knowledge-store.cjs.md#s-1a5da3a57f3f493c>) (FunctionDeclaration)
- [validateKnowledgeIndex.&lt;anonymous@39:22&gt;](<knowledge-store.cjs.md#s-259f2791e445d8a1>) (ArrowFunction)
- [validateKnowledgeIndex.&lt;anonymous@43:35&gt;](<knowledge-store.cjs.md#s-189657214727a1c2>) (ArrowFunction)
- [saveKnowledgeIndex](<knowledge-store.cjs.md#s-f5cf3fded367d084>) (FunctionDeclaration)
- [saveKnowledgeIndex.writeIndex](<knowledge-store.cjs.md#s-ab21395f497a6f7a>) (FunctionExpression)
- [resolveKnowledgeCarousel](<knowledge-store.cjs.md#s-0a40595eebb2b005>) (FunctionDeclaration)
- [resolveKnowledgeCarousel.&lt;anonymous@111:14&gt;](<knowledge-store.cjs.md#s-dd57847dd8f13e88>) (ArrowFunction)
- [resolveKnowledgeCarousel.&lt;anonymous@112:11&gt;](<knowledge-store.cjs.md#s-f21e76c6a1e5cc1e>) (ArrowFunction)
- [previewKnowledgeSource](<knowledge-store.cjs.md#s-a88534ef3749fde8>) (FunctionDeclaration)
- [previewKnowledgeSource.previewSource](<knowledge-store.cjs.md#s-7bbe281df15093b6>) (FunctionExpression)
- [saveKnowledgeNote](<knowledge-store.cjs.md#s-0374b9b66dbd945c>) (FunctionDeclaration)
- [saveKnowledgeNote.saveSourceNote](<knowledge-store.cjs.md#s-4291ad6c43deafce>) (FunctionExpression)
- [saveKnowledgeNote.saveSourceNote.&lt;anonymous@144:23&gt;](<knowledge-store.cjs.md#s-d7b44be748fb711a>) (ArrowFunction)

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
- require — module-loader; [electron/domains/knowledge/knowledge-store.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L13>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:358](<../../../../../../../electron/backend-identity.test.cjs#L358>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:12](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L12>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-05824c5cb2c50aee"></a>

## publicState

[electron/domains/knowledge/knowledge-store.cjs:16](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L16>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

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

- [readKnowledgeIndex](<knowledge-store.cjs.md#s-4c0c3edfce30b184>) — [electron/domains/knowledge/knowledge-store.cjs:31](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L31>)
- [saveKnowledgeIndex.writeIndex](<knowledge-store.cjs.md#s-ab21395f497a6f7a>) — [electron/domains/knowledge/knowledge-store.cjs:85](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L85>)
- [saveKnowledgeIndex.writeIndex](<knowledge-store.cjs.md#s-ab21395f497a6f7a>) — [electron/domains/knowledge/knowledge-store.cjs:102](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L102>)
- [saveKnowledgeNote.saveSourceNote](<knowledge-store.cjs.md#s-4291ad6c43deafce>) — [electron/domains/knowledge/knowledge-store.cjs:151](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L151>)

Unresolved / external call sites: 1.

- Array.isArray — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:22](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L22>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:358](<../../../../../../../electron/backend-identity.test.cjs#L358>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:12](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L12>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-4c0c3edfce30b184"></a>

## readKnowledgeIndex

[electron/domains/knowledge/knowledge-store.cjs:29](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L29>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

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

- [publicState](<knowledge-store.cjs.md#s-05824c5cb2c50aee>) — [electron/domains/knowledge/knowledge-store.cjs:31](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L31>)
- [readRecord](<knowledge-source-access.cjs.md#s-9e369167fc59d0c0>) — [electron/domains/knowledge/knowledge-store.cjs:31](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L31>)

**Called by (statically resolved):**

- [&lt;anonymous@354:94&gt;.&lt;anonymous@355:11&gt;](<../../backend-identity.test.cjs.md#s-727650d333f2e619>) — [electron/backend-identity.test.cjs:359](<../../../../../../../electron/backend-identity.test.cjs#L359>)
- [&lt;anonymous@428:103&gt;.&lt;anonymous@429:11&gt;](<../../backend-identity.test.cjs.md#s-19eecb2cb97ad092>) — [electron/backend-identity.test.cjs:431](<../../../../../../../electron/backend-identity.test.cjs#L431>)
- [&lt;anonymous@554:111&gt;.&lt;anonymous@555:11&gt;](<../../backend-identity.test.cjs.md#s-c55af5cfbf10921e>) — [electron/backend-identity.test.cjs:565](<../../../../../../../electron/backend-identity.test.cjs#L565>)
- [registerWorldViewIpc."knowledge-load"](<../../core/ipc/worldview-ipc.cjs.md#s-5a8f3387ecfc03c0>) — [electron/core/ipc/worldview-ipc.cjs:33](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L33>)
- [&lt;anonymous@98:86&gt;.&lt;anonymous@99:22&gt;](<knowledge-store.test.cjs.md#s-bf2d9cd52533bc64>) — [electron/domains/knowledge/knowledge-store.test.cjs:108](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L108>)
- [&lt;anonymous@98:86&gt;.&lt;anonymous@99:22&gt;](<knowledge-store.test.cjs.md#s-bf2d9cd52533bc64>) — [electron/domains/knowledge/knowledge-store.test.cjs:136](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L136>)
- [&lt;anonymous@98:86&gt;.&lt;anonymous@99:22&gt;](<knowledge-store.test.cjs.md#s-bf2d9cd52533bc64>) — [electron/domains/knowledge/knowledge-store.test.cjs:137](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L137>)
- [&lt;anonymous@98:86&gt;.&lt;anonymous@99:22&gt;](<knowledge-store.test.cjs.md#s-bf2d9cd52533bc64>) — [electron/domains/knowledge/knowledge-store.test.cjs:148](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L148>)
- [&lt;anonymous@205:99&gt;.&lt;anonymous@206:22&gt;](<knowledge-store.test.cjs.md#s-2462cd3fd9106de3>) — [electron/domains/knowledge/knowledge-store.test.cjs:255](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L255>)
- [&lt;anonymous@267:91&gt;.&lt;anonymous@268:22&gt;](<knowledge-store.test.cjs.md#s-a8cffca973c1888b>) — [electron/domains/knowledge/knowledge-store.test.cjs:277](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L277>)
- [&lt;anonymous@267:91&gt;.&lt;anonymous@268:22&gt;](<knowledge-store.test.cjs.md#s-a8cffca973c1888b>) — [electron/domains/knowledge/knowledge-store.test.cjs:278](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L278>)
- [&lt;anonymous@267:91&gt;.&lt;anonymous@268:22&gt;](<knowledge-store.test.cjs.md#s-a8cffca973c1888b>) — [electron/domains/knowledge/knowledge-store.test.cjs:287](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L287>)
- [capture](<../../engines/backend-identity/identity-compiler.cjs.md#s-1f99e7da5df73158>) — [electron/engines/backend-identity/identity-compiler.cjs:153](<../../../../../../../electron/engines/backend-identity/identity-compiler.cjs#L153>)

Unresolved / external call sites: 1.

- readWorldViewChip — signature-only-candidate; [electron/domains/knowledge/knowledge-store.cjs:30](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L30>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:359](<../../../../../../../electron/backend-identity.test.cjs#L359>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:431](<../../../../../../../electron/backend-identity.test.cjs#L431>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:565](<../../../../../../../electron/backend-identity.test.cjs#L565>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:108](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L108>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:136](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L136>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:137](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L137>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:148](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L148>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:255](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L255>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:277](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L277>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:278](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L278>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:287](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L287>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:358](<../../../../../../../electron/backend-identity.test.cjs#L358>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:12](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L12>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-1a5da3a57f3f493c"></a>

## validateKnowledgeIndex

[electron/domains/knowledge/knowledge-store.cjs:35](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L35>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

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

- [parseKnowledgeIndex](<../indexing/knowledge-index.cjs.md#s-3df08f93105e7e65>) — [electron/domains/knowledge/knowledge-store.cjs:36](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L36>)

**Called by (statically resolved):**

- [registerWorldViewIpc."knowledge-validate"](<../../core/ipc/worldview-ipc.cjs.md#s-73865e0cab6f55d7>) — [electron/core/ipc/worldview-ipc.cjs:35](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L35>)
- [saveKnowledgeIndex.writeIndex](<knowledge-store.cjs.md#s-ab21395f497a6f7a>) — [electron/domains/knowledge/knowledge-store.cjs:83](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L83>)
- [&lt;anonymous@156:76&gt;.&lt;anonymous@157:22&gt;](<knowledge-store.test.cjs.md#s-9421e865c0095163>) — [electron/domains/knowledge/knowledge-store.test.cjs:197](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L197>)

Unresolved / external call sites: 4.

- readWorldViewChip — signature-only-candidate; [electron/domains/knowledge/knowledge-store.cjs:37](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L37>)
- Map — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:38](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L38>)
- chip.sources.map — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:39](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L39>)
- component.sourceIds.forEach — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:43](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L43>)

**Related tests / acceptance harnesses:**

- [electron/domains/knowledge/knowledge-store.test.cjs:197](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L197>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:358](<../../../../../../../electron/backend-identity.test.cjs#L358>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:12](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L12>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-259f2791e445d8a1"></a>

## validateKnowledgeIndex.&lt;anonymous@39:22&gt;

[electron/domains/knowledge/knowledge-store.cjs:39](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L39>) · ArrowFunction · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateKnowledgeIndex](<knowledge-store.cjs.md#s-1a5da3a57f3f493c>).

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
- [electron/backend-identity.test.cjs:358](<../../../../../../../electron/backend-identity.test.cjs#L358>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:12](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L12>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-189657214727a1c2"></a>

## validateKnowledgeIndex.&lt;anonymous@43:35&gt;

[electron/domains/knowledge/knowledge-store.cjs:43](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L43>) · ArrowFunction · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateKnowledgeIndex](<knowledge-store.cjs.md#s-1a5da3a57f3f493c>).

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

- assigned.get — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:44](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L44>)
- parsed.errors.push — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:46](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L46>)
- parsed.errors.push — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:51](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L51>)
- &#91;".png", ".jpg", ".jpeg"&#93;.includes — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:57](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L57>)
- source.extension.toLowerCase — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:57](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L57>)
- parsed.errors.push — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:59](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L59>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:358](<../../../../../../../electron/backend-identity.test.cjs#L358>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:12](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L12>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-f5cf3fded367d084"></a>

## saveKnowledgeIndex

[electron/domains/knowledge/knowledge-store.cjs:69](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L69>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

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
- [fixture](<../../backend-identity.test.cjs.md#s-6f27c967fea62906>) — [electron/backend-identity.test.cjs:242](<../../../../../../../electron/backend-identity.test.cjs#L242>)
- [&lt;anonymous@428:103&gt;.&lt;anonymous@429:11&gt;](<../../backend-identity.test.cjs.md#s-19eecb2cb97ad092>) — [electron/backend-identity.test.cjs:432](<../../../../../../../electron/backend-identity.test.cjs#L432>)
- [&lt;anonymous@554:111&gt;.&lt;anonymous@555:11&gt;](<../../backend-identity.test.cjs.md#s-c55af5cfbf10921e>) — [electron/backend-identity.test.cjs:566](<../../../../../../../electron/backend-identity.test.cjs#L566>)
- [registerWorldViewIpc."knowledge-draft"](<../../core/ipc/worldview-ipc.cjs.md#s-3dee6a1417ec751b>) — [electron/core/ipc/worldview-ipc.cjs:34](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L34>)
- [registerWorldViewIpc."knowledge-apply"](<../../core/ipc/worldview-ipc.cjs.md#s-629b8787b3039fc4>) — [electron/core/ipc/worldview-ipc.cjs:36](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L36>)
- [&lt;anonymous@98:86&gt;.&lt;anonymous@99:22&gt;](<knowledge-store.test.cjs.md#s-bf2d9cd52533bc64>) — [electron/domains/knowledge/knowledge-store.test.cjs:115](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L115>)
- [&lt;anonymous@98:86&gt;.&lt;anonymous@99:22&gt;](<knowledge-store.test.cjs.md#s-bf2d9cd52533bc64>) — [electron/domains/knowledge/knowledge-store.test.cjs:124](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L124>)
- [&lt;anonymous@98:86&gt;.&lt;anonymous@99:22&gt;](<knowledge-store.test.cjs.md#s-bf2d9cd52533bc64>) — [electron/domains/knowledge/knowledge-store.test.cjs:139](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L139>)
- [&lt;anonymous@156:76&gt;.&lt;anonymous@157:22&gt;](<knowledge-store.test.cjs.md#s-9421e865c0095163>) — [electron/domains/knowledge/knowledge-store.test.cjs:158](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L158>)
- [&lt;anonymous@156:76&gt;.&lt;anonymous@157:22&gt;](<knowledge-store.test.cjs.md#s-9421e865c0095163>) — [electron/domains/knowledge/knowledge-store.test.cjs:174](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L174>)
- [&lt;anonymous@156:76&gt;.&lt;anonymous@157:22&gt;](<knowledge-store.test.cjs.md#s-9421e865c0095163>) — [electron/domains/knowledge/knowledge-store.test.cjs:186](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L186>)
- [&lt;anonymous@156:76&gt;.&lt;anonymous@157:22&gt;](<knowledge-store.test.cjs.md#s-9421e865c0095163>) — [electron/domains/knowledge/knowledge-store.test.cjs:191](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L191>)
- [&lt;anonymous@205:99&gt;.&lt;anonymous@206:22&gt;](<knowledge-store.test.cjs.md#s-2462cd3fd9106de3>) — [electron/domains/knowledge/knowledge-store.test.cjs:207](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L207>)
- [&lt;anonymous@267:91&gt;.&lt;anonymous@268:22&gt;](<knowledge-store.test.cjs.md#s-a8cffca973c1888b>) — [electron/domains/knowledge/knowledge-store.test.cjs:270](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L270>)
- [&lt;anonymous@267:91&gt;.&lt;anonymous@268:22&gt;](<knowledge-store.test.cjs.md#s-a8cffca973c1888b>) — [electron/domains/knowledge/knowledge-store.test.cjs:271](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L271>)
- [&lt;anonymous@267:91&gt;.&lt;anonymous@268:22&gt;](<knowledge-store.test.cjs.md#s-a8cffca973c1888b>) — [electron/domains/knowledge/knowledge-store.test.cjs:289](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L289>)
- [main](<../../../scripts/acceptance/electron-backend-reset-smoke.cjs.md#s-648eff2573c5a425>) — [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>)
- [main](<../../../scripts/acceptance/electron-entity-runtime-live.cjs.md#s-3663b4aaa801fb5b>) — [scripts/acceptance/electron-entity-runtime-live.cjs:36](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L36>)

Unresolved / external call sites: 3.

- Buffer.byteLength — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:72](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L72>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:74](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L74>)
- withWorldViewMutation — signature-only-candidate; [electron/domains/knowledge/knowledge-store.cjs:75](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L75>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:74](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L74>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:242](<../../../../../../../electron/backend-identity.test.cjs#L242>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:432](<../../../../../../../electron/backend-identity.test.cjs#L432>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:566](<../../../../../../../electron/backend-identity.test.cjs#L566>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:115](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L115>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:124](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L124>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:139](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L139>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:158](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L158>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:174](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L174>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:186](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L186>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:191](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L191>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:207](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L207>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:270](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L270>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:271](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L271>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:289](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L289>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:36](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L36>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:358](<../../../../../../../electron/backend-identity.test.cjs#L358>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:12](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L12>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-ab21395f497a6f7a"></a>

## saveKnowledgeIndex.writeIndex

[electron/domains/knowledge/knowledge-store.cjs:75](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L75>) · FunctionExpression · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [saveKnowledgeIndex](<knowledge-store.cjs.md#s-f5cf3fded367d084>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [readRecord](<knowledge-source-access.cjs.md#s-9e369167fc59d0c0>) — [electron/domains/knowledge/knowledge-store.cjs:77](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L77>)
- [validateKnowledgeIndex](<knowledge-store.cjs.md#s-1a5da3a57f3f493c>) — [electron/domains/knowledge/knowledge-store.cjs:83](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L83>)
- [publicState](<knowledge-store.cjs.md#s-05824c5cb2c50aee>) — [electron/domains/knowledge/knowledge-store.cjs:85](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L85>)
- [writeTextAtomic](<../../core/persistence/json-store.cjs.md#s-eaf1fb4e46036574>) — [electron/domains/knowledge/knowledge-store.cjs:101](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L101>)
- [publicState](<knowledge-store.cjs.md#s-05824c5cb2c50aee>) — [electron/domains/knowledge/knowledge-store.cjs:102](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L102>)
- [readRecord](<knowledge-source-access.cjs.md#s-9e369167fc59d0c0>) — [electron/domains/knowledge/knowledge-store.cjs:102](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L102>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- readWorldViewChip — signature-only-candidate; [electron/domains/knowledge/knowledge-store.cjs:76](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L76>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:79](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L79>)
- yaml.dump — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:96](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L96>)
- Buffer.byteLength — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:97](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L97>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:98](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L98>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:358](<../../../../../../../electron/backend-identity.test.cjs#L358>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:12](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L12>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-0a40595eebb2b005"></a>

## resolveKnowledgeCarousel

[electron/domains/knowledge/knowledge-store.cjs:107](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L107>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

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

- [readRecord](<knowledge-source-access.cjs.md#s-9e369167fc59d0c0>) — [electron/domains/knowledge/knowledge-store.cjs:109](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L109>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- readWorldViewChip — signature-only-candidate; [electron/domains/knowledge/knowledge-store.cjs:108](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L108>)
- record.menus .flatMap((menu) =&gt; menu.carousels ?? &#91;&#93;) .find — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:110](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L110>)
- record.menus .flatMap — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:110](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L110>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:114](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L114>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:358](<../../../../../../../electron/backend-identity.test.cjs#L358>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:12](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L12>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-dd57847dd8f13e88"></a>

## resolveKnowledgeCarousel.&lt;anonymous@111:14&gt;

[electron/domains/knowledge/knowledge-store.cjs:111](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L111>) · ArrowFunction · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [resolveKnowledgeCarousel](<knowledge-store.cjs.md#s-0a40595eebb2b005>).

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
- [electron/backend-identity.test.cjs:358](<../../../../../../../electron/backend-identity.test.cjs#L358>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:12](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L12>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-f21e76c6a1e5cc1e"></a>

## resolveKnowledgeCarousel.&lt;anonymous@112:11&gt;

[electron/domains/knowledge/knowledge-store.cjs:112](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L112>) · ArrowFunction · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [resolveKnowledgeCarousel](<knowledge-store.cjs.md#s-0a40595eebb2b005>).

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
- [electron/backend-identity.test.cjs:358](<../../../../../../../electron/backend-identity.test.cjs#L358>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:12](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L12>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-a88534ef3749fde8"></a>

## previewKnowledgeSource

[electron/domains/knowledge/knowledge-store.cjs:119](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L119>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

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

- [resolveKnowledgeSource](<knowledge-source-access.cjs.md#s-533d0fd9803550f8>) — [electron/domains/knowledge/knowledge-store.cjs:120](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L120>)

**Called by (statically resolved):**

- [registerWorldViewIpc."knowledge-preview"](<../../core/ipc/worldview-ipc.cjs.md#s-81ac28b719a8d551>) — [electron/core/ipc/worldview-ipc.cjs:37](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L37>)
- [&lt;anonymous@205:99&gt;.&lt;anonymous@206:22&gt;](<knowledge-store.test.cjs.md#s-2462cd3fd9106de3>) — [electron/domains/knowledge/knowledge-store.test.cjs:225](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L225>)
- [&lt;anonymous@205:99&gt;.&lt;anonymous@206:22&gt;](<knowledge-store.test.cjs.md#s-2462cd3fd9106de3>) — [electron/domains/knowledge/knowledge-store.test.cjs:242](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L242>)
- [&lt;anonymous@205:99&gt;.&lt;anonymous@206:22&gt;](<knowledge-store.test.cjs.md#s-2462cd3fd9106de3>) — [electron/domains/knowledge/knowledge-store.test.cjs:246](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L246>)
- [&lt;anonymous@205:99&gt;.&lt;anonymous@206:22&gt;](<knowledge-store.test.cjs.md#s-2462cd3fd9106de3>) — [electron/domains/knowledge/knowledge-store.test.cjs:251](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L251>)
- [&lt;anonymous@205:99&gt;.&lt;anonymous@206:22&gt;](<knowledge-store.test.cjs.md#s-2462cd3fd9106de3>) — [electron/domains/knowledge/knowledge-store.test.cjs:260](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L260>)

Unresolved / external call sites: 4.

- path.extname(source.sourceRef).toLowerCase — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:121](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L121>)
- path.extname — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:121](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L121>)
- path.basename — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:122](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L122>)
- withWorldViewMutation — signature-only-candidate; [electron/domains/knowledge/knowledge-store.cjs:123](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L123>)

**Related tests / acceptance harnesses:**

- [electron/domains/knowledge/knowledge-store.test.cjs:225](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L225>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:242](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L242>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:246](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L246>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:251](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L251>) — static-call-site; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:260](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L260>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:358](<../../../../../../../electron/backend-identity.test.cjs#L358>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:12](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L12>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-7bbe281df15093b6"></a>

## previewKnowledgeSource.previewSource

[electron/domains/knowledge/knowledge-store.cjs:123](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L123>) · FunctionExpression · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [previewKnowledgeSource](<knowledge-store.cjs.md#s-a88534ef3749fde8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [resolveKnowledgeSource](<knowledge-source-access.cjs.md#s-533d0fd9803550f8>) — [electron/domains/knowledge/knowledge-store.cjs:124](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L124>)
- [readVaultPreview](<../universe/vault-service.cjs.md#s-99bf52d0ee2a836e>) — [electron/domains/knowledge/knowledge-store.cjs:125](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L125>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:358](<../../../../../../../electron/backend-identity.test.cjs#L358>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:12](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L12>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-0374b9b66dbd945c"></a>

## saveKnowledgeNote

[electron/domains/knowledge/knowledge-store.cjs:130](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L130>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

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

- [&lt;anonymous@354:94&gt;.&lt;anonymous@355:11&gt;](<../../backend-identity.test.cjs.md#s-727650d333f2e619>) — [electron/backend-identity.test.cjs:362](<../../../../../../../electron/backend-identity.test.cjs#L362>)
- [registerWorldViewIpc."knowledge-note"](<../../core/ipc/worldview-ipc.cjs.md#s-58b3bbfe11c14d67>) — [electron/core/ipc/worldview-ipc.cjs:29](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L29>)

Unresolved / external call sites: 2.

- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:132](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L132>)
- withWorldViewMutation — signature-only-candidate; [electron/domains/knowledge/knowledge-store.cjs:133](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L133>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:362](<../../../../../../../electron/backend-identity.test.cjs#L362>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:358](<../../../../../../../electron/backend-identity.test.cjs#L358>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:12](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L12>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-4291ad6c43deafce"></a>

## saveKnowledgeNote.saveSourceNote

[electron/domains/knowledge/knowledge-store.cjs:133](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L133>) · FunctionExpression · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [saveKnowledgeNote](<knowledge-store.cjs.md#s-0374b9b66dbd945c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [resolveKnowledgeSource](<knowledge-source-access.cjs.md#s-533d0fd9803550f8>) — [electron/domains/knowledge/knowledge-store.cjs:134](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L134>)
- [readRecord](<knowledge-source-access.cjs.md#s-9e369167fc59d0c0>) — [electron/domains/knowledge/knowledge-store.cjs:135](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L135>)
- [writeTextAtomic](<../../core/persistence/json-store.cjs.md#s-eaf1fb4e46036574>) — [electron/domains/knowledge/knowledge-store.cjs:150](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L150>)
- [publicState](<knowledge-store.cjs.md#s-05824c5cb2c50aee>) — [electron/domains/knowledge/knowledge-store.cjs:151](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L151>)
- [readRecord](<knowledge-source-access.cjs.md#s-9e369167fc59d0c0>) — [electron/domains/knowledge/knowledge-store.cjs:151](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L151>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:137](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L137>)
- Array.isArray — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:140](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L140>)
- notes.filter — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:144](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L144>)
- yaml.dump — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:147](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L147>)
- Buffer.byteLength — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:148](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L148>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-store.cjs:149](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L149>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:358](<../../../../../../../electron/backend-identity.test.cjs#L358>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:12](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L12>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-d7b44be748fb711a"></a>

## saveKnowledgeNote.saveSourceNote.&lt;anonymous@144:23&gt;

[electron/domains/knowledge/knowledge-store.cjs:144](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L144>) · ArrowFunction · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [saveKnowledgeNote.saveSourceNote](<knowledge-store.cjs.md#s-4291ad6c43deafce>).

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
- [electron/backend-identity.test.cjs:358](<../../../../../../../electron/backend-identity.test.cjs#L358>) — file-import-only; coverage not established.
- [electron/domains/knowledge/knowledge-store.test.cjs:12](<../../../../../../../electron/domains/knowledge/knowledge-store.test.cjs#L12>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.
