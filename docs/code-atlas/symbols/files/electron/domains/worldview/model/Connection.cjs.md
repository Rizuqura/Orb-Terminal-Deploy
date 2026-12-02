# electron/domains/worldview/model/Connection.cjs: symbols

[Atlas](<../../../../../../README.md>) / [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>) / [electron/domains/worldview/model/Connection.cjs:1](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/worldview/model/Connection.cjs](<Connection.cjs.md#s-e137ecb2ea0acd8a>) (Module)
- [Connection](<Connection.cjs.md#s-6d87363d28890a6c>) (ClassDeclaration)
- [Connection.constructor](<Connection.cjs.md#s-d6c1ec5a51d80cca>) (Constructor)
- [Connection.fromRecord](<Connection.cjs.md#s-8e5b9746944b56b7>) (MethodDeclaration)
- [Connection.getSnapshot](<Connection.cjs.md#s-dd337b87b81c5953>) (MethodDeclaration)
- [Connection.withMetadata](<Connection.cjs.md#s-0ffb60c778ee835c>) (MethodDeclaration)
- [Connection.toRecord](<Connection.cjs.md#s-8ab560a684d6b70d>) (MethodDeclaration)

<a id="s-e137ecb2ea0acd8a"></a>

## electron/domains/worldview/model/Connection.cjs

[electron/domains/worldview/model/Connection.cjs:1](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L1>) · Module · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- require — module-loader; [electron/domains/worldview/model/Connection.cjs:4](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L4>)
- require — module-loader; [electron/domains/worldview/model/Connection.cjs:5](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L5>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6d87363d28890a6c"></a>

## Connection

[electron/domains/worldview/model/Connection.cjs:8](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L8>) · ClassDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Immutable relationship value: owns endpoints and descriptive metadata, never Entity knowledge or access grants.

Purpose evidence: jsdoc.

Exported as: Connection ([electron/domains/worldview/model/Connection.cjs:1](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L1>)).

Lexical owner: [electron/domains/worldview/model/Connection.cjs](<Connection.cjs.md#s-e137ecb2ea0acd8a>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d6c1ec5a51d80cca"></a>

## Connection.constructor

[electron/domains/worldview/model/Connection.cjs:11](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L11>) · Constructor · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Validates explicit Output-to-Input roles and distinct endpoints; copies caller state without I/O.

Purpose evidence: jsdoc.

Lexical owner: [Connection](<Connection.cjs.md#s-6d87363d28890a6c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| snapshot | any | compiler-inferred | required |

Returns: Connection (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [requireInvariant](<../contracts/worldview-errors.cjs.md#s-2dc3226dc732f323>) — [electron/domains/worldview/model/Connection.cjs:13](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L13>)

**Called by (statically resolved):**

- [Connection.fromRecord](<Connection.cjs.md#s-8e5b9746944b56b7>) — [electron/domains/worldview/model/Connection.cjs:22](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L22>)
- [Connection.withMetadata](<Connection.cjs.md#s-0ffb60c778ee835c>) — [electron/domains/worldview/model/Connection.cjs:42](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L42>)
- [WorldView.connect](<WorldView.cjs.md#s-eb2c0a1c8b491b24>) — [electron/domains/worldview/model/WorldView.cjs:48](<../../../../../../../../electron/domains/worldview/model/WorldView.cjs#L48>)
- [&lt;anonymous@91:82&gt;.&lt;anonymous@110:5&gt;](<../tests/worldview-domain.test.cjs.md#s-e99fcdb1e3e613df>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:111](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L111>)
- [&lt;anonymous@91:82&gt;.&lt;anonymous@117:5&gt;](<../tests/worldview-domain.test.cjs.md#s-3d393ce46dddd6f7>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:118](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L118>)
- [&lt;anonymous@91:82&gt;.&lt;anonymous@130:5&gt;](<../tests/worldview-domain.test.cjs.md#s-b19dccf3ca7f240d>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:131](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L131>)

Unresolved / external call sites: 1.

- connectionSchema.parse — external-or-dynamic-dispatch; [electron/domains/worldview/model/Connection.cjs:12](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L12>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:111](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L111>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:118](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L118>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:131](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L131>) — static-call-site; coverage not established.

<a id="s-8e5b9746944b56b7"></a>

## Connection.fromRecord

[electron/domains/worldview/model/Connection.cjs:20](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L20>) · MethodDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Converts the flat semantic storage/IPC record into logical endpoints.

Purpose evidence: jsdoc.

Lexical owner: [Connection](<Connection.cjs.md#s-6d87363d28890a6c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| record | any | compiler-inferred | required |

Returns: Connection (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [Connection.constructor](<Connection.cjs.md#s-d6c1ec5a51d80cca>) — [electron/domains/worldview/model/Connection.cjs:22](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L22>)

**Called by (statically resolved):**

- [WorldViewRepository.read.&lt;anonymous@29:14&gt;](<../repositories/WorldViewRepository.cjs.md#s-c694dccf57d7b05c>) — [electron/domains/worldview/repositories/WorldViewRepository.cjs:29](<../../../../../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L29>)
- [WorldViewService.createConnection](<../services/WorldViewService.cjs.md#s-bf9efb3d2453cacd>) — [electron/domains/worldview/services/WorldViewService.cjs:76](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L76>)
- [WorldViewService.updateConnection](<../services/WorldViewService.cjs.md#s-761749547de19beb>) — [electron/domains/worldview/services/WorldViewService.cjs:87](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L87>)
- [&lt;anonymous@91:82&gt;](<../tests/worldview-domain.test.cjs.md#s-782b39bf159bd6a2>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:93](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L93>)
- [&lt;anonymous@91:82&gt;.&lt;anonymous@123:17&gt;](<../tests/worldview-domain.test.cjs.md#s-8760be2cf892f795>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:124](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L124>)
- [&lt;anonymous@91:82&gt;.&lt;anonymous@126:17&gt;](<../tests/worldview-domain.test.cjs.md#s-f0139649a87a4605>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:127](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L127>)
- [&lt;anonymous@139:105&gt;](<../tests/worldview-domain.test.cjs.md#s-136afdd6ec74a67c>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:141](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L141>)
- [&lt;anonymous@139:105&gt;.&lt;anonymous@142:17&gt;](<../tests/worldview-domain.test.cjs.md#s-37993612b32ce253>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:142](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L142>)
- [&lt;anonymous@139:105&gt;.&lt;anonymous@144:5&gt;](<../tests/worldview-domain.test.cjs.md#s-26e722234978c77f>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:144](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L144>)
- [&lt;anonymous@139:105&gt;](<../tests/worldview-domain.test.cjs.md#s-136afdd6ec74a67c>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:147](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L147>)
- [&lt;anonymous@172:85&gt;](<../tests/worldview-domain.test.cjs.md#s-c777c595f60601d9>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:174](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L174>)
- [&lt;anonymous@172:85&gt;](<../tests/worldview-domain.test.cjs.md#s-c777c595f60601d9>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:175](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L175>)
- [&lt;anonymous@305:89&gt;](<../tests/worldview-domain.test.cjs.md#s-bb34dbfb7f74dcb0>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:307](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L307>)
- [&lt;anonymous@305:89&gt;](<../tests/worldview-domain.test.cjs.md#s-bb34dbfb7f74dcb0>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:308](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L308>)

Unresolved / external call sites: 1.

- connectorSchema.parse — external-or-dynamic-dispatch; [electron/domains/worldview/model/Connection.cjs:21](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L21>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:93](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L93>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:124](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L124>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:127](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L127>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:141](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L141>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:142](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L142>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:144](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L144>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:147](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L147>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:174](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L174>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:175](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L175>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:307](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L307>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:308](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L308>) — static-call-site; coverage not established.

<a id="s-dd337b87b81c5953"></a>

## Connection.getSnapshot

[electron/domains/worldview/model/Connection.cjs:37](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L37>) · MethodDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Returns an independent serializable value; caller edits cannot mutate the connection.

Purpose evidence: jsdoc.

Lexical owner: [Connection](<Connection.cjs.md#s-6d87363d28890a6c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [Connection.withMetadata](<Connection.cjs.md#s-0ffb60c778ee835c>) — [electron/domains/worldview/model/Connection.cjs:42](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L42>)
- [WorldView.connect](<WorldView.cjs.md#s-eb2c0a1c8b491b24>) — [electron/domains/worldview/model/WorldView.cjs:49](<../../../../../../../../electron/domains/worldview/model/WorldView.cjs#L49>)
- [WorldViewRepository.read.&lt;anonymous@29:14&gt;](<../repositories/WorldViewRepository.cjs.md#s-c694dccf57d7b05c>) — [electron/domains/worldview/repositories/WorldViewRepository.cjs:29](<../../../../../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L29>)
- [WorldViewService.createConnection](<../services/WorldViewService.cjs.md#s-bf9efb3d2453cacd>) — [electron/domains/worldview/services/WorldViewService.cjs:77](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L77>)
- [WorldViewService.updateConnection](<../services/WorldViewService.cjs.md#s-761749547de19beb>) — [electron/domains/worldview/services/WorldViewService.cjs:88](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L88>)
- [&lt;anonymous@91:82&gt;](<../tests/worldview-domain.test.cjs.md#s-782b39bf159bd6a2>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:94](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L94>)
- [&lt;anonymous@91:82&gt;](<../tests/worldview-domain.test.cjs.md#s-782b39bf159bd6a2>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:106](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L106>)
- [&lt;anonymous@91:82&gt;](<../tests/worldview-domain.test.cjs.md#s-782b39bf159bd6a2>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:107](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L107>)
- [&lt;anonymous@91:82&gt;](<../tests/worldview-domain.test.cjs.md#s-782b39bf159bd6a2>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:108](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L108>)

Unresolved / external call sites: 1.

- structuredClone — external-or-dynamic-dispatch; [electron/domains/worldview/model/Connection.cjs:38](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L38>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:94](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L94>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:106](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L106>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:107](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L107>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:108](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L108>) — static-call-site; coverage not established.

<a id="s-0ffb60c778ee835c"></a>

## Connection.withMetadata

[electron/domains/worldview/model/Connection.cjs:41](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L41>) · MethodDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Returns a new value with the same ID/endpoints; validation occurs before replacing any metadata.

Purpose evidence: jsdoc.

Lexical owner: [Connection](<Connection.cjs.md#s-6d87363d28890a6c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| metadata | any | compiler-inferred | required |
| direction | any | compiler-inferred | optional, default present |

Returns: Connection (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [Connection.constructor](<Connection.cjs.md#s-d6c1ec5a51d80cca>) — [electron/domains/worldview/model/Connection.cjs:42](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L42>)
- [Connection.getSnapshot](<Connection.cjs.md#s-dd337b87b81c5953>) — [electron/domains/worldview/model/Connection.cjs:42](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L42>)

**Called by (statically resolved):**

- [&lt;anonymous@91:82&gt;](<../tests/worldview-domain.test.cjs.md#s-782b39bf159bd6a2>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:102](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L102>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:102](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L102>) — static-call-site; coverage not established.

<a id="s-8ab560a684d6b70d"></a>

## Connection.toRecord

[electron/domains/worldview/model/Connection.cjs:45](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L45>) · MethodDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Produces the canonical flat semantic record used by IPC and persistence.

Purpose evidence: jsdoc.

Lexical owner: [Connection](<Connection.cjs.md#s-6d87363d28890a6c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [WorldViewService.createConnection](<../services/WorldViewService.cjs.md#s-bf9efb3d2453cacd>) — [electron/domains/worldview/services/WorldViewService.cjs:83](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L83>)
- [WorldViewService.updateConnection](<../services/WorldViewService.cjs.md#s-761749547de19beb>) — [electron/domains/worldview/services/WorldViewService.cjs:101](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L101>)
- [&lt;anonymous@91:82&gt;](<../tests/worldview-domain.test.cjs.md#s-782b39bf159bd6a2>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:101](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L101>)

Unresolved / external call sites: 1.

- connectorSchema.parse — external-or-dynamic-dispatch; [electron/domains/worldview/model/Connection.cjs:47](<../../../../../../../../electron/domains/worldview/model/Connection.cjs#L47>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:101](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L101>) — static-call-site; coverage not established.
