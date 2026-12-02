# electron/domains/knowledge/knowledge-source-access.cjs: symbols

[Atlas](<../../../../../README.md>) / [Knowledge indexing and source access](<../../../../../modules/knowledge.md>) / [electron/domains/knowledge/knowledge-source-access.cjs:1](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/knowledge/knowledge-source-access.cjs](<knowledge-source-access.cjs.md#s-6adcb9bb250cbec8>) (Module)
- [knowledgePath](<knowledge-source-access.cjs.md#s-a59b66a0a3d42c60>) (FunctionDeclaration)
- [readRecord](<knowledge-source-access.cjs.md#s-9e369167fc59d0c0>) (FunctionDeclaration)
- [resolveKnowledgeSource](<knowledge-source-access.cjs.md#s-533d0fd9803550f8>) (FunctionDeclaration)
- [resolveKnowledgeSource.&lt;anonymous@87:24&gt;](<knowledge-source-access.cjs.md#s-0328591661d8c451>) (ArrowFunction)
- [resolveKnowledgeSource.&lt;anonymous@87:24&gt;.&lt;anonymous@88:46&gt;](<knowledge-source-access.cjs.md#s-5bd175ceeb7f4140>) (ArrowFunction)
- [resolveKnowledgeSource.&lt;anonymous@94:36&gt;](<knowledge-source-access.cjs.md#s-da82000a0e4a9d8f>) (ArrowFunction)
- [deleteKnowledgeRecord](<knowledge-source-access.cjs.md#s-0f864e45cb803b0d>) (FunctionDeclaration)

<a id="s-6adcb9bb250cbec8"></a>

## electron/domains/knowledge/knowledge-source-access.cjs

[electron/domains/knowledge/knowledge-source-access.cjs:1](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L1>) · Module · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 7.

- require — module-loader; [electron/domains/knowledge/knowledge-source-access.cjs:1](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L1>)
- require — module-loader; [electron/domains/knowledge/knowledge-source-access.cjs:2](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L2>)
- require — module-loader; [electron/domains/knowledge/knowledge-source-access.cjs:3](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L3>)
- require — module-loader; [electron/domains/knowledge/knowledge-source-access.cjs:4](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L4>)
- require — module-loader; [electron/domains/knowledge/knowledge-source-access.cjs:5](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L5>)
- require — module-loader; [electron/domains/knowledge/knowledge-source-access.cjs:6](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L6>)
- require — module-loader; [electron/domains/knowledge/knowledge-source-access.cjs:7](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L7>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:253](<../../../../../../../tests/integration/architecture-contract.test.cjs#L253>) — file-import-only; coverage not established.

<a id="s-a59b66a0a3d42c60"></a>

## knowledgePath

[electron/domains/knowledge/knowledge-source-access.cjs:10](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L10>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

Resolves an entity-specific companion document inside the existing protected metadata namespace.

Purpose evidence: jsdoc.

Lexical owner: [electron/domains/knowledge/knowledge-source-access.cjs](<knowledge-source-access.cjs.md#s-6adcb9bb250cbec8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [rejectSymlink](<../../core/persistence/json-store.cjs.md#s-aaddc8aab5c0d073>) — [electron/domains/knowledge/knowledge-source-access.cjs:16](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L16>)
- [rejectSymlink](<../../core/persistence/json-store.cjs.md#s-aaddc8aab5c0d073>) — [electron/domains/knowledge/knowledge-source-access.cjs:19](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L19>)

**Called by (statically resolved):**

- [readRecord](<knowledge-source-access.cjs.md#s-9e369167fc59d0c0>) — [electron/domains/knowledge/knowledge-source-access.cjs:25](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L25>)
- [deleteKnowledgeRecord](<knowledge-source-access.cjs.md#s-0f864e45cb803b0d>) — [electron/domains/knowledge/knowledge-source-access.cjs:106](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L106>)

Unresolved / external call sites: 5.

- /^&#91;a-zA-Z0-9_-&#93;{1,128}$/.test — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:11](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L11>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:12](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L12>)
- fs.realpath — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:13](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L13>)
- path.join — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:15](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L15>)
- path.join — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:18](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L18>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:253](<../../../../../../../tests/integration/architecture-contract.test.cjs#L253>) — file-import-only; coverage not established.

<a id="s-9e369167fc59d0c0"></a>

## readRecord

[electron/domains/knowledge/knowledge-source-access.cjs:24](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L24>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

Reads a bounded manual-index companion with an optimistic version token; damaged records throw and are never overwritten.

Purpose evidence: jsdoc.

Exported as: readRecord ([electron/domains/knowledge/knowledge-source-access.cjs:1](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L1>)).

Lexical owner: [electron/domains/knowledge/knowledge-source-access.cjs](<knowledge-source-access.cjs.md#s-6adcb9bb250cbec8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [knowledgePath](<knowledge-source-access.cjs.md#s-a59b66a0a3d42c60>) — [electron/domains/knowledge/knowledge-source-access.cjs:25](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L25>)
- [parseKnowledgeIndex](<../indexing/knowledge-index.cjs.md#s-3df08f93105e7e65>) — [electron/domains/knowledge/knowledge-source-access.cjs:63](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L63>)

**Called by (statically resolved):**

- [resolveKnowledgeSource](<knowledge-source-access.cjs.md#s-533d0fd9803550f8>) — [electron/domains/knowledge/knowledge-source-access.cjs:83](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L83>)
- [readKnowledgeIndex](<knowledge-store.cjs.md#s-7395d24d20646c7a>) — [electron/domains/knowledge/knowledge-store.cjs:33](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L33>)
- [saveKnowledgeIndex.writeIndex](<knowledge-store.cjs.md#s-45acb8de03a75926>) — [electron/domains/knowledge/knowledge-store.cjs:79](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L79>)
- [saveKnowledgeIndex.writeIndex](<knowledge-store.cjs.md#s-45acb8de03a75926>) — [electron/domains/knowledge/knowledge-store.cjs:104](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L104>)
- [resolveKnowledgeCarousel](<knowledge-store.cjs.md#s-98fa0b84abd08bc3>) — [electron/domains/knowledge/knowledge-store.cjs:119](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L119>)
- [saveKnowledgeNote.saveSourceNote](<knowledge-store.cjs.md#s-5138d1a0fb5520db>) — [electron/domains/knowledge/knowledge-store.cjs:145](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L145>)
- [saveKnowledgeNote.saveSourceNote](<knowledge-store.cjs.md#s-5138d1a0fb5520db>) — [electron/domains/knowledge/knowledge-store.cjs:161](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L161>)

Unresolved / external call sites: 12.

- fs.stat — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:28](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L28>)
- stats.isFile — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:29](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L29>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:30](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L30>)
- fs.readFile — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:33](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L33>)
- /^---\\r?\\n(&#91;\\s\\S&#93;*?)\\r?\\n---(?:\\r?\\n&#124;$)(&#91;\\s\\S&#93;*)$/.exec — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:46](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L46>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:50](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L50>)
- yaml.load — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:53](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L53>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:61](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L61>)
- 4 additional sites in [symbol-index.json](<../../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:253](<../../../../../../../tests/integration/architecture-contract.test.cjs#L253>) — file-import-only; coverage not established.

<a id="s-533d0fd9803550f8"></a>

## resolveKnowledgeSource

[electron/domains/knowledge/knowledge-source-access.cjs:82](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L82>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

Authorizes legacy or grouped applied references against current assignments for preview/locating. Broken references throw.

Purpose evidence: jsdoc.

Exported as: resolveKnowledgeSource ([electron/domains/knowledge/knowledge-source-access.cjs:1](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L1>)), resolveKnowledgeSource ([electron/domains/knowledge/knowledge-store.cjs:1](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L1>)).

Lexical owner: [electron/domains/knowledge/knowledge-source-access.cjs](<knowledge-source-access.cjs.md#s-6adcb9bb250cbec8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |
| sourceId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [readRecord](<knowledge-source-access.cjs.md#s-9e369167fc59d0c0>) — [electron/domains/knowledge/knowledge-source-access.cjs:83](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L83>)

**Called by (statically resolved):**

- [registerWorldViewIpc."knowledge-reveal"](<../../core/ipc/worldview-ipc.cjs.md#s-d5a23fbe1c3ce54d>) — [electron/core/ipc/worldview-ipc.cjs:39](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L39>)
- [previewKnowledgeSource](<knowledge-store.cjs.md#s-f5a258117f2bc1c2>) — [electron/domains/knowledge/knowledge-store.cjs:130](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L130>)
- [previewKnowledgeSource.previewSource](<knowledge-store.cjs.md#s-4291ad6c43deafce>) — [electron/domains/knowledge/knowledge-store.cjs:134](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L134>)
- [saveKnowledgeNote.saveSourceNote](<knowledge-store.cjs.md#s-5138d1a0fb5520db>) — [electron/domains/knowledge/knowledge-store.cjs:144](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L144>)

Unresolved / external call sites: 6.

- readWorldViewChip — signature-only-candidate; [electron/domains/knowledge/knowledge-source-access.cjs:84](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L84>)
- record.menus.some — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:87](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L87>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:93](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L93>)
- chip.sources.find — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:94](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L94>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:96](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L96>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:100](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L100>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:253](<../../../../../../../tests/integration/architecture-contract.test.cjs#L253>) — file-import-only; coverage not established.

<a id="s-0328591661d8c451"></a>

## resolveKnowledgeSource.&lt;anonymous@87:24&gt;

[electron/domains/knowledge/knowledge-source-access.cjs:87](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L87>) · ArrowFunction · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [resolveKnowledgeSource](<knowledge-source-access.cjs.md#s-533d0fd9803550f8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| menu | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- &#91;menu, ...(menu.carousels ?? &#91;&#93;)&#93;.some — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:88](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L88>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:253](<../../../../../../../tests/integration/architecture-contract.test.cjs#L253>) — file-import-only; coverage not established.

<a id="s-5bd175ceeb7f4140"></a>

## resolveKnowledgeSource.&lt;anonymous@87:24&gt;.&lt;anonymous@88:46&gt;

[electron/domains/knowledge/knowledge-source-access.cjs:88](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L88>) · ArrowFunction · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [resolveKnowledgeSource.&lt;anonymous@87:24&gt;](<knowledge-source-access.cjs.md#s-0328591661d8c451>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| component | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- component.sourceIds.includes — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:89](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L89>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:253](<../../../../../../../tests/integration/architecture-contract.test.cjs#L253>) — file-import-only; coverage not established.

<a id="s-da82000a0e4a9d8f"></a>

## resolveKnowledgeSource.&lt;anonymous@94:36&gt;

[electron/domains/knowledge/knowledge-source-access.cjs:94](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L94>) · ArrowFunction · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [resolveKnowledgeSource](<knowledge-source-access.cjs.md#s-533d0fd9803550f8>).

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

- [tests/integration/architecture-contract.test.cjs:253](<../../../../../../../tests/integration/architecture-contract.test.cjs#L253>) — file-import-only; coverage not established.

<a id="s-0f864e45cb803b0d"></a>

## deleteKnowledgeRecord

[electron/domains/knowledge/knowledge-source-access.cjs:105](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L105>) · FunctionDeclaration · production · [Knowledge indexing and source access](<../../../../../modules/knowledge.md>)

Deletes an entity-specific Knowledge companion safely and idempotently.

Purpose evidence: jsdoc.

Exported as: deleteKnowledgeRecord ([electron/domains/knowledge/knowledge-source-access.cjs:1](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L1>)).

Lexical owner: [electron/domains/knowledge/knowledge-source-access.cjs](<knowledge-source-access.cjs.md#s-6adcb9bb250cbec8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [knowledgePath](<knowledge-source-access.cjs.md#s-a59b66a0a3d42c60>) — [electron/domains/knowledge/knowledge-source-access.cjs:106](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L106>)
- [rejectSymlink](<../../core/persistence/json-store.cjs.md#s-aaddc8aab5c0d073>) — [electron/domains/knowledge/knowledge-source-access.cjs:107](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L107>)

**Called by (statically resolved):**

- [deleteKnowledgeIndex.removeIndex](<knowledge-store.cjs.md#s-3670626750f80bbb>) — [electron/domains/knowledge/knowledge-store.cjs:112](<../../../../../../../electron/domains/knowledge/knowledge-store.cjs#L112>)

Unresolved / external call sites: 1.

- fs.unlink — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:109](<../../../../../../../electron/domains/knowledge/knowledge-source-access.cjs#L109>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:253](<../../../../../../../tests/integration/architecture-contract.test.cjs#L253>) — file-import-only; coverage not established.
