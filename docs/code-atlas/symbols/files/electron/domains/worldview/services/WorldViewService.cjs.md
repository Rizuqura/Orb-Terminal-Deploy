# electron/domains/worldview/services/WorldViewService.cjs: symbols

[Atlas](<../../../../../../README.md>) / [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>) / [electron/domains/worldview/services/WorldViewService.cjs:1](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/worldview/services/WorldViewService.cjs](<WorldViewService.cjs.md#s-0339137873bf49c0>) (Module)
- [WorldViewService](<WorldViewService.cjs.md#s-805cc763e008fe57>) (ClassDeclaration)
- [WorldViewService.constructor](<WorldViewService.cjs.md#s-681d336ec2e58fe6>) (Constructor)
- [WorldViewService.constructor.&lt;anonymous@16:21&gt;](<WorldViewService.cjs.md#s-0c84d22007b1e5bb>) (ArrowFunction)
- [WorldViewService.permit](<WorldViewService.cjs.md#s-c77a355bee05a0bd>) (MethodDeclaration)
- [WorldViewService.load](<WorldViewService.cjs.md#s-47622285aaf93455>) (MethodDeclaration)
- [WorldViewService.saveChip](<WorldViewService.cjs.md#s-9dac2f38bbf311a0>) (MethodDeclaration)
- [WorldViewService.removeEntity](<WorldViewService.cjs.md#s-b52758d298009f14>) (MethodDeclaration)
- [WorldViewService.createConnection](<WorldViewService.cjs.md#s-bf9efb3d2453cacd>) (MethodDeclaration)
- [WorldViewService.updateConnection](<WorldViewService.cjs.md#s-761749547de19beb>) (MethodDeclaration)
- [WorldViewService.updateConnection.&lt;anonymous@96:46&gt;](<WorldViewService.cjs.md#s-aa0a1b824a9bf063>) (ArrowFunction)
- [WorldViewService.disconnect](<WorldViewService.cjs.md#s-49499fbc6b875b47>) (MethodDeclaration)
- [WorldViewService.listDirectConnections](<WorldViewService.cjs.md#s-bec23f4e3c8fba0b>) (MethodDeclaration)
- [WorldViewService.listDirectConnections.&lt;anonymous@126:27&gt;](<WorldViewService.cjs.md#s-f98c2261930365d0>) (ArrowFunction)

<a id="s-0339137873bf49c0"></a>

## electron/domains/worldview/services/WorldViewService.cjs

[electron/domains/worldview/services/WorldViewService.cjs:1](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L1>) · Module · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- require — module-loader; [electron/domains/worldview/services/WorldViewService.cjs:1](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L1>)
- require — module-loader; [electron/domains/worldview/services/WorldViewService.cjs:2](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L2>)
- require — module-loader; [electron/domains/worldview/services/WorldViewService.cjs:3](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L3>)
- require — module-loader; [electron/domains/worldview/services/WorldViewService.cjs:4](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L4>)
- require — module-loader; [electron/domains/worldview/services/WorldViewService.cjs:7](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L7>)
- require — module-loader; [electron/domains/worldview/services/WorldViewService.cjs:9](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L9>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-805cc763e008fe57"></a>

## WorldViewService

[electron/domains/worldview/services/WorldViewService.cjs:12](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L12>) · ClassDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Coordinates WorldView invariants with trusted host authorization and compatible persistence. Never invokes knowledge readers or inference.

Purpose evidence: jsdoc.

Exported as: WorldViewService ([electron/domains/worldview/services/WorldViewService.cjs:1](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L1>)).

Lexical owner: [electron/domains/worldview/services/WorldViewService.cjs](<WorldViewService.cjs.md#s-0339137873bf49c0>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-681d336ec2e58fe6"></a>

## WorldViewService.constructor

[electron/domains/worldview/services/WorldViewService.cjs:14](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L14>) · Constructor · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Host supplies authority; absent/false/truthy non-boolean admission denies. Context must be constructed by trusted backend code.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewService](<WorldViewService.cjs.md#s-805cc763e008fe57>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {     repository = new WorldViewRepository(),     authorization = async () =&gt; false,   } | { repository?: WorldViewRepository; authorization?: () =&gt; unknown; } | compiler-inferred | optional, default present |

Returns: WorldViewService (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldViewRepository.constructor](<../repositories/WorldViewRepository.cjs.md#s-daa329050e52f346>) — [electron/domains/worldview/services/WorldViewService.cjs:15](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L15>)

**Called by (statically resolved):**

- [registerWorldViewIpc](<../../../core/ipc/worldview-ipc.cjs.md#s-820a552f500a2bc1>) — [electron/core/ipc/worldview-ipc.cjs:10](<../../../../../../../../electron/core/ipc/worldview-ipc.cjs#L10>)
- [&lt;anonymous@35:94&gt;](<../../entity/tests/entity-repository.test.cjs.md#s-f6295f2de7da93d4>) — [electron/domains/entity/tests/entity-repository.test.cjs:41](<../../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L41>)
- [fixture](<../tests/worldview-domain.test.cjs.md#s-4337a6c8e6e4f156>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:61](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L61>)
- [&lt;anonymous@200:97&gt;](<../tests/worldview-domain.test.cjs.md#s-1a305e164ba79f96>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:214](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L214>)
- [&lt;anonymous@237:99&gt;](<../tests/worldview-domain.test.cjs.md#s-6a73c092e3fbb827>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:272](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L272>)
- [&lt;anonymous@305:89&gt;](<../tests/worldview-domain.test.cjs.md#s-bb34dbfb7f74dcb0>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:315](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L315>)
- [&lt;anonymous@337:75&gt;](<../tests/worldview-domain.test.cjs.md#s-2fb34cdd192a7221>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:339](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L339>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/domains/entity/tests/entity-repository.test.cjs:41](<../../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L41>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:61](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L61>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:214](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L214>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:272](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L272>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:315](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L315>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:339](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L339>) — static-call-site; coverage not established.

<a id="s-0c84d22007b1e5bb"></a>

## WorldViewService.constructor.&lt;anonymous@16:21&gt;

[electron/domains/worldview/services/WorldViewService.cjs:16](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L16>) · ArrowFunction · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldViewService.constructor](<WorldViewService.cjs.md#s-681d336ec2e58fe6>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c77a355bee05a0bd"></a>

## WorldViewService.permit

[electron/domains/worldview/services/WorldViewService.cjs:22](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L22>) · MethodDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Requires literal-true admission for the operation and Entity scope; no renderer-supplied approval flags are interpreted here.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewService](<WorldViewService.cjs.md#s-805cc763e008fe57>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| context | any | compiler-inferred | required |
| operation | any | compiler-inferred | required |
| entityIds | {} | compiler-inferred | optional, default present |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [requireInvariant](<../contracts/worldview-errors.cjs.md#s-2dc3226dc732f323>) — [electron/domains/worldview/services/WorldViewService.cjs:23](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L23>)

**Called by (statically resolved):**

- [WorldViewService.load](<WorldViewService.cjs.md#s-47622285aaf93455>) — [electron/domains/worldview/services/WorldViewService.cjs:31](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L31>)
- [WorldViewService.load](<WorldViewService.cjs.md#s-47622285aaf93455>) — [electron/domains/worldview/services/WorldViewService.cjs:33](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L33>)
- [WorldViewService.saveChip](<WorldViewService.cjs.md#s-9dac2f38bbf311a0>) — [electron/domains/worldview/services/WorldViewService.cjs:38](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L38>)
- [WorldViewService.saveChip](<WorldViewService.cjs.md#s-9dac2f38bbf311a0>) — [electron/domains/worldview/services/WorldViewService.cjs:51](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L51>)
- [WorldViewService.removeEntity](<WorldViewService.cjs.md#s-b52758d298009f14>) — [electron/domains/worldview/services/WorldViewService.cjs:58](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L58>)
- [WorldViewService.removeEntity](<WorldViewService.cjs.md#s-b52758d298009f14>) — [electron/domains/worldview/services/WorldViewService.cjs:66](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L66>)
- [WorldViewService.createConnection](<WorldViewService.cjs.md#s-bf9efb3d2453cacd>) — [electron/domains/worldview/services/WorldViewService.cjs:79](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L79>)
- [WorldViewService.createConnection](<WorldViewService.cjs.md#s-bf9efb3d2453cacd>) — [electron/domains/worldview/services/WorldViewService.cjs:82](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L82>)
- [WorldViewService.updateConnection](<WorldViewService.cjs.md#s-761749547de19beb>) — [electron/domains/worldview/services/WorldViewService.cjs:90](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L90>)
- [WorldViewService.updateConnection](<WorldViewService.cjs.md#s-761749547de19beb>) — [electron/domains/worldview/services/WorldViewService.cjs:98](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L98>)
- [WorldViewService.disconnect](<WorldViewService.cjs.md#s-49499fbc6b875b47>) — [electron/domains/worldview/services/WorldViewService.cjs:108](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L108>)
- [WorldViewService.disconnect](<WorldViewService.cjs.md#s-49499fbc6b875b47>) — [electron/domains/worldview/services/WorldViewService.cjs:113](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L113>)
- [WorldViewService.listDirectConnections](<WorldViewService.cjs.md#s-bec23f4e3c8fba0b>) — [electron/domains/worldview/services/WorldViewService.cjs:119](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L119>)
- [WorldViewService.listDirectConnections](<WorldViewService.cjs.md#s-bec23f4e3c8fba0b>) — [electron/domains/worldview/services/WorldViewService.cjs:131](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L131>)

Unresolved / external call sites: 1.

- this.authorization — signature-only-candidate; [electron/domains/worldview/services/WorldViewService.cjs:24](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L24>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-47622285aaf93455"></a>

## WorldViewService.load

[electron/domains/worldview/services/WorldViewService.cjs:30](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L30>) · MethodDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Reads the existing DTO after host admission, then rechecks before disclosing it across IPC.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewService](<WorldViewService.cjs.md#s-805cc763e008fe57>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| context | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldViewService.permit](<WorldViewService.cjs.md#s-c77a355bee05a0bd>) — [electron/domains/worldview/services/WorldViewService.cjs:31](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L31>)
- [WorldViewRepository.read](<../repositories/WorldViewRepository.cjs.md#s-91419ef7bf2fa99e>) — [electron/domains/worldview/services/WorldViewService.cjs:32](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L32>)
- [WorldViewService.permit](<WorldViewService.cjs.md#s-c77a355bee05a0bd>) — [electron/domains/worldview/services/WorldViewService.cjs:33](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L33>)

**Called by (statically resolved):**

- [registerWorldViewIpc.load](<../../../core/ipc/worldview-ipc.cjs.md#s-162c399206d1a92a>) — [electron/core/ipc/worldview-ipc.cjs:43](<../../../../../../../../electron/core/ipc/worldview-ipc.cjs#L43>)
- [&lt;anonymous@35:94&gt;](<../../entity/tests/entity-repository.test.cjs.md#s-f6295f2de7da93d4>) — [electron/domains/entity/tests/entity-repository.test.cjs:97](<../../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L97>)
- [&lt;anonymous@200:97&gt;](<../tests/worldview-domain.test.cjs.md#s-1a305e164ba79f96>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:216](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L216>)
- [&lt;anonymous@337:75&gt;](<../tests/worldview-domain.test.cjs.md#s-2fb34cdd192a7221>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:348](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L348>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/domains/entity/tests/entity-repository.test.cjs:97](<../../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L97>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:216](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L216>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:348](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L348>) — static-call-site; coverage not established.

<a id="s-9dac2f38bbf311a0"></a>

## WorldViewService.saveChip

[electron/domains/worldview/services/WorldViewService.cjs:37](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L37>) · MethodDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Compatibility save for the existing combined metadata/placement IPC. Only placement/membership is modeled here; Entity validation/persistence stays in its adapter.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewService](<WorldViewService.cjs.md#s-805cc763e008fe57>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| context | any | compiler-inferred | required |
| chip | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldViewService.permit](<WorldViewService.cjs.md#s-c77a355bee05a0bd>) — [electron/domains/worldview/services/WorldViewService.cjs:38](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L38>)
- [WorldView.constructor](<../model/WorldView.cjs.md#s-eb02dd22cedad2c1>) — [electron/domains/worldview/services/WorldViewService.cjs:41](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L41>)
- [WorldView.addEntity](<../model/WorldView.cjs.md#s-c66653250b4bea0a>) — [electron/domains/worldview/services/WorldViewService.cjs:43](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L43>)
- [WorldViewService.permit](<WorldViewService.cjs.md#s-c77a355bee05a0bd>) — [electron/domains/worldview/services/WorldViewService.cjs:51](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L51>)
- [WorldViewRepository.saveChip](<../repositories/WorldViewRepository.cjs.md#s-27f3832301869646>) — [electron/domains/worldview/services/WorldViewService.cjs:52](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L52>)

**Called by (statically resolved):**

- [registerWorldViewIpc.save](<../../../core/ipc/worldview-ipc.cjs.md#s-c6a9015516d56860>) — [electron/core/ipc/worldview-ipc.cjs:44](<../../../../../../../../electron/core/ipc/worldview-ipc.cjs#L44>)
- [&lt;anonymous@35:94&gt;](<../../entity/tests/entity-repository.test.cjs.md#s-f6295f2de7da93d4>) — [electron/domains/entity/tests/entity-repository.test.cjs:44](<../../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L44>)
- [&lt;anonymous@35:94&gt;](<../../entity/tests/entity-repository.test.cjs.md#s-f6295f2de7da93d4>) — [electron/domains/entity/tests/entity-repository.test.cjs:45](<../../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L45>)
- [&lt;anonymous@35:94&gt;](<../../entity/tests/entity-repository.test.cjs.md#s-f6295f2de7da93d4>) — [electron/domains/entity/tests/entity-repository.test.cjs:99](<../../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L99>)
- [&lt;anonymous@200:97&gt;](<../tests/worldview-domain.test.cjs.md#s-1a305e164ba79f96>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:220](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L220>)

Unresolved / external call sites: 1.

- Error — external-or-dynamic-dispatch; [electron/domains/worldview/services/WorldViewService.cjs:48](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L48>)

**Related tests / acceptance harnesses:**

- [electron/domains/entity/tests/entity-repository.test.cjs:44](<../../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L44>) — static-call-site; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:45](<../../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L45>) — static-call-site; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:99](<../../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L99>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:220](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L220>) — static-call-site; coverage not established.

<a id="s-b52758d298009f14"></a>

## WorldViewService.removeEntity

[electron/domains/worldview/services/WorldViewService.cjs:56](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L56>) · MethodDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Removes membership via the existing deletion boundary. Physical dangling connections remain readable for legacy compatibility; no source is deleted.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewService](<WorldViewService.cjs.md#s-805cc763e008fe57>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| context | any | compiler-inferred | required |
| entityId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldViewService.permit](<WorldViewService.cjs.md#s-c77a355bee05a0bd>) — [electron/domains/worldview/services/WorldViewService.cjs:58](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L58>)
- [WorldViewRepository.read](<../repositories/WorldViewRepository.cjs.md#s-91419ef7bf2fa99e>) — [electron/domains/worldview/services/WorldViewService.cjs:60](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L60>)
- [WorldViewService.permit](<WorldViewService.cjs.md#s-c77a355bee05a0bd>) — [electron/domains/worldview/services/WorldViewService.cjs:66](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L66>)
- [deleteKnowledgeIndex](<../../knowledge/knowledge-store.cjs.md#s-f40976755dc58de2>) — [electron/domains/worldview/services/WorldViewService.cjs:69](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L69>)
- [WorldViewRepository.deleteChip](<../repositories/WorldViewRepository.cjs.md#s-aa8fb2db0a6612b2>) — [electron/domains/worldview/services/WorldViewService.cjs:71](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L71>)

**Called by (statically resolved):**

- [registerWorldViewIpc.delete](<../../../core/ipc/worldview-ipc.cjs.md#s-45e4902472925a66>) — [electron/core/ipc/worldview-ipc.cjs:45](<../../../../../../../../electron/core/ipc/worldview-ipc.cjs#L45>)

Unresolved / external call sites: 2.

- identifier.parse — external-or-dynamic-dispatch; [electron/domains/worldview/services/WorldViewService.cjs:57](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L57>)
- world.removeEntity — external-or-dynamic-dispatch; [electron/domains/worldview/services/WorldViewService.cjs:64](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L64>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-bf9efb3d2453cacd"></a>

## WorldViewService.createConnection

[electron/domains/worldview/services/WorldViewService.cjs:75](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L75>) · MethodDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Validates semantic endpoints and membership before queued creation. Exact retries are still accepted by storage.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewService](<WorldViewService.cjs.md#s-805cc763e008fe57>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| context | any | compiler-inferred | required |
| record | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [Connection.fromRecord](<../model/Connection.cjs.md#s-8e5b9746944b56b7>) — [electron/domains/worldview/services/WorldViewService.cjs:76](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L76>)
- [Connection.getSnapshot](<../model/Connection.cjs.md#s-dd337b87b81c5953>) — [electron/domains/worldview/services/WorldViewService.cjs:77](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L77>)
- [WorldViewService.permit](<WorldViewService.cjs.md#s-c77a355bee05a0bd>) — [electron/domains/worldview/services/WorldViewService.cjs:79](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L79>)
- [WorldViewRepository.endpointWorld](<../repositories/WorldViewRepository.cjs.md#s-29baed00af233aad>) — [electron/domains/worldview/services/WorldViewService.cjs:80](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L80>)
- [WorldViewService.permit](<WorldViewService.cjs.md#s-c77a355bee05a0bd>) — [electron/domains/worldview/services/WorldViewService.cjs:82](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L82>)
- [WorldViewRepository.createConnection](<../repositories/WorldViewRepository.cjs.md#s-a831539ba65e984b>) — [electron/domains/worldview/services/WorldViewService.cjs:83](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L83>)
- [Connection.toRecord](<../model/Connection.cjs.md#s-8ab560a684d6b70d>) — [electron/domains/worldview/services/WorldViewService.cjs:83](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L83>)

**Called by (statically resolved):**

- [registerWorldViewIpc."connector-create"](<../../../core/ipc/worldview-ipc.cjs.md#s-e0e88093d9e8f4f8>) — [electron/core/ipc/worldview-ipc.cjs:30](<../../../../../../../../electron/core/ipc/worldview-ipc.cjs#L30>)
- [&lt;anonymous@35:94&gt;](<../../entity/tests/entity-repository.test.cjs.md#s-f6295f2de7da93d4>) — [electron/domains/entity/tests/entity-repository.test.cjs:56](<../../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L56>)
- [&lt;anonymous@200:97&gt;](<../tests/worldview-domain.test.cjs.md#s-1a305e164ba79f96>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:227](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L227>)

Unresolved / external call sites: 1.

- world.connect — external-or-dynamic-dispatch; [electron/domains/worldview/services/WorldViewService.cjs:81](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L81>)

**Related tests / acceptance harnesses:**

- [electron/domains/entity/tests/entity-repository.test.cjs:56](<../../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L56>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:227](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L227>) — static-call-site; coverage not established.

<a id="s-761749547de19beb"></a>

## WorldViewService.updateConnection

[electron/domains/worldview/services/WorldViewService.cjs:86](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L86>) · MethodDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Updates metadata through the existing expected-snapshot contract. Persistence rechecks endpoints and concurrent edits.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewService](<WorldViewService.cjs.md#s-805cc763e008fe57>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| context | any | compiler-inferred | required |
| record | any | compiler-inferred | required |
| previous | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [Connection.fromRecord](<../model/Connection.cjs.md#s-8e5b9746944b56b7>) — [electron/domains/worldview/services/WorldViewService.cjs:87](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L87>)
- [Connection.getSnapshot](<../model/Connection.cjs.md#s-dd337b87b81c5953>) — [electron/domains/worldview/services/WorldViewService.cjs:88](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L88>)
- [WorldViewService.permit](<WorldViewService.cjs.md#s-c77a355bee05a0bd>) — [electron/domains/worldview/services/WorldViewService.cjs:90](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L90>)
- [WorldViewRepository.read](<../repositories/WorldViewRepository.cjs.md#s-91419ef7bf2fa99e>) — [electron/domains/worldview/services/WorldViewService.cjs:91](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L91>)
- [WorldViewService.permit](<WorldViewService.cjs.md#s-c77a355bee05a0bd>) — [electron/domains/worldview/services/WorldViewService.cjs:98](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L98>)
- [WorldViewRepository.updateConnection](<../repositories/WorldViewRepository.cjs.md#s-e6def28894ad4362>) — [electron/domains/worldview/services/WorldViewService.cjs:99](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L99>)
- [Connection.toRecord](<../model/Connection.cjs.md#s-8ab560a684d6b70d>) — [electron/domains/worldview/services/WorldViewService.cjs:101](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L101>)

**Called by (statically resolved):**

- [registerWorldViewIpc."connector-update"](<../../../core/ipc/worldview-ipc.cjs.md#s-49d7c075ffac1f77>) — [electron/core/ipc/worldview-ipc.cjs:31](<../../../../../../../../electron/core/ipc/worldview-ipc.cjs#L31>)

Unresolved / external call sites: 3.

- world.getSnapshot().connections.some — external-or-dynamic-dispatch; [electron/domains/worldview/services/WorldViewService.cjs:96](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L96>)
- world.getSnapshot — external-or-dynamic-dispatch; [electron/domains/worldview/services/WorldViewService.cjs:96](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L96>)
- world.updateConnection — external-or-dynamic-dispatch; [electron/domains/worldview/services/WorldViewService.cjs:97](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L97>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-aa0a1b824a9bf063"></a>

## WorldViewService.updateConnection.&lt;anonymous@96:46&gt;

[electron/domains/worldview/services/WorldViewService.cjs:96](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L96>) · ArrowFunction · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldViewService.updateConnection](<WorldViewService.cjs.md#s-761749547de19beb>).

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

No direct static call/import association found; coverage unknown.

<a id="s-49499fbc6b875b47"></a>

## WorldViewService.disconnect

[electron/domains/worldview/services/WorldViewService.cjs:106](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L106>) · MethodDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Deletes only a named connection after backend authorization; no Entity or knowledge mutation follows.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewService](<WorldViewService.cjs.md#s-805cc763e008fe57>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| context | any | compiler-inferred | required |
| connectionId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldViewService.permit](<WorldViewService.cjs.md#s-c77a355bee05a0bd>) — [electron/domains/worldview/services/WorldViewService.cjs:108](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L108>)
- [WorldViewRepository.connectionEntities](<../repositories/WorldViewRepository.cjs.md#s-a43f5163c18edd36>) — [electron/domains/worldview/services/WorldViewService.cjs:109](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L109>)
- [WorldViewService.permit](<WorldViewService.cjs.md#s-c77a355bee05a0bd>) — [electron/domains/worldview/services/WorldViewService.cjs:113](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L113>)
- [WorldViewRepository.deleteConnection](<../repositories/WorldViewRepository.cjs.md#s-d80b86147b2451c3>) — [electron/domains/worldview/services/WorldViewService.cjs:114](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L114>)

**Called by (statically resolved):**

- [registerWorldViewIpc."connector-delete"](<../../../core/ipc/worldview-ipc.cjs.md#s-05b9cf7a96296d47>) — [electron/core/ipc/worldview-ipc.cjs:32](<../../../../../../../../electron/core/ipc/worldview-ipc.cjs#L32>)
- [&lt;anonymous@200:97&gt;](<../tests/worldview-domain.test.cjs.md#s-1a305e164ba79f96>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:231](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L231>)
- [&lt;anonymous@237:99&gt;](<../tests/worldview-domain.test.cjs.md#s-6a73c092e3fbb827>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:276](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L276>)

Unresolved / external call sites: 1.

- identifier.parse — external-or-dynamic-dispatch; [electron/domains/worldview/services/WorldViewService.cjs:107](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L107>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:231](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L231>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:276](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L276>) — static-call-site; coverage not established.

<a id="s-bec23f4e3c8fba0b"></a>

## WorldViewService.listDirectConnections

[electron/domains/worldview/services/WorldViewService.cjs:117](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L117>) · MethodDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Returns a one-hop metadata-only page for an admitted member. No neighbor knowledge, private Identity or onward traversal is requested.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewService](<WorldViewService.cjs.md#s-805cc763e008fe57>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| context | any | compiler-inferred | required |
| { entityId, direction = "both" } | { entityId: any; direction?: string; } | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldViewService.permit](<WorldViewService.cjs.md#s-c77a355bee05a0bd>) — [electron/domains/worldview/services/WorldViewService.cjs:119](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L119>)
- [WorldViewRepository.read](<../repositories/WorldViewRepository.cjs.md#s-91419ef7bf2fa99e>) — [electron/domains/worldview/services/WorldViewService.cjs:120](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L120>)
- [requireInvariant](<../contracts/worldview-errors.cjs.md#s-2dc3226dc732f323>) — [electron/domains/worldview/services/WorldViewService.cjs:123](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L123>)
- [WorldViewService.permit](<WorldViewService.cjs.md#s-c77a355bee05a0bd>) — [electron/domains/worldview/services/WorldViewService.cjs:131](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L131>)

**Called by (statically resolved):**

- [&lt;anonymous@305:89&gt;](<../tests/worldview-domain.test.cjs.md#s-bb34dbfb7f74dcb0>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:322](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L322>)
- [&lt;anonymous@305:89&gt;](<../tests/worldview-domain.test.cjs.md#s-bb34dbfb7f74dcb0>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:332](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L332>)

Unresolved / external call sites: 4.

- identifier.parse — external-or-dynamic-dispatch; [electron/domains/worldview/services/WorldViewService.cjs:118](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L118>)
- world .getSnapshot() .memberships.some — external-or-dynamic-dispatch; [electron/domains/worldview/services/WorldViewService.cjs:124](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L124>)
- world .getSnapshot — external-or-dynamic-dispatch; [electron/domains/worldview/services/WorldViewService.cjs:124](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L124>)
- world.getDirectConnections — external-or-dynamic-dispatch; [electron/domains/worldview/services/WorldViewService.cjs:130](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L130>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:322](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L322>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:332](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L332>) — static-call-site; coverage not established.

<a id="s-f98c2261930365d0"></a>

## WorldViewService.listDirectConnections.&lt;anonymous@126:27&gt;

[electron/domains/worldview/services/WorldViewService.cjs:126](<../../../../../../../../electron/domains/worldview/services/WorldViewService.cjs#L126>) · ArrowFunction · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldViewService.listDirectConnections](<WorldViewService.cjs.md#s-bec23f4e3c8fba0b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| member | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
