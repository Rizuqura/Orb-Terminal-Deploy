# electron/core/ipc/worldview-ipc.cjs: symbols

[Atlas](<../../../../../README.md>) / [WorldView desktop IPC](<../../../../../modules/worldview.md>) / [electron/core/ipc/worldview-ipc.cjs:1](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/core/ipc/worldview-ipc.cjs](<worldview-ipc.cjs.md#s-ed467b4c0b047c43>) (Module)
- [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>) (FunctionDeclaration)
- [registerWorldViewIpc.authorization](<worldview-ipc.cjs.md#s-2f15c5bb3b6d1911>) (FunctionDeclaration)
- [registerWorldViewIpc.inspectIdentity](<worldview-ipc.cjs.md#s-283f7f5c9bfa8b2e>) (ArrowFunction)
- [registerWorldViewIpc."identity-copy"](<worldview-ipc.cjs.md#s-8fec750c16d706d2>) (ArrowFunction)
- [registerWorldViewIpc."identity-status"](<worldview-ipc.cjs.md#s-5533f8434bb36ecc>) (ArrowFunction)
- [registerWorldViewIpc."identity-generate"](<worldview-ipc.cjs.md#s-290b88147803da8b>) (ArrowFunction)
- [registerWorldViewIpc."identity-chunks"](<worldview-ipc.cjs.md#s-03f7b74aec7b4bd9>) (ArrowFunction)
- [registerWorldViewIpc."identity-capabilities"](<worldview-ipc.cjs.md#s-b05545310f6671dd>) (ArrowFunction)
- [registerWorldViewIpc."knowledge-note"](<worldview-ipc.cjs.md#s-58b3bbfe11c14d67>) (ArrowFunction)
- [registerWorldViewIpc."connector-create"](<worldview-ipc.cjs.md#s-e0e88093d9e8f4f8>) (ArrowFunction)
- [registerWorldViewIpc."connector-update"](<worldview-ipc.cjs.md#s-49d7c075ffac1f77>) (ArrowFunction)
- [registerWorldViewIpc."connector-delete"](<worldview-ipc.cjs.md#s-05b9cf7a96296d47>) (ArrowFunction)
- [registerWorldViewIpc."knowledge-load"](<worldview-ipc.cjs.md#s-5a8f3387ecfc03c0>) (ArrowFunction)
- [registerWorldViewIpc."knowledge-draft"](<worldview-ipc.cjs.md#s-3dee6a1417ec751b>) (ArrowFunction)
- [registerWorldViewIpc."knowledge-validate"](<worldview-ipc.cjs.md#s-73865e0cab6f55d7>) (ArrowFunction)
- [registerWorldViewIpc."knowledge-apply"](<worldview-ipc.cjs.md#s-629b8787b3039fc4>) (ArrowFunction)
- [registerWorldViewIpc."knowledge-preview"](<worldview-ipc.cjs.md#s-81ac28b719a8d551>) (ArrowFunction)
- [registerWorldViewIpc."knowledge-reveal"](<worldview-ipc.cjs.md#s-d5a23fbe1c3ce54d>) (ArrowFunction)
- [registerWorldViewIpc.load](<worldview-ipc.cjs.md#s-162c399206d1a92a>) (ArrowFunction)
- [registerWorldViewIpc.save](<worldview-ipc.cjs.md#s-c6a9015516d56860>) (ArrowFunction)
- [registerWorldViewIpc.delete](<worldview-ipc.cjs.md#s-45e4902472925a66>) (ArrowFunction)
- [registerWorldViewIpc.list](<worldview-ipc.cjs.md#s-0aa80155a541eef1>) (ArrowFunction)
- [registerWorldViewIpc.assign](<worldview-ipc.cjs.md#s-bedcec8d5ed8ff6d>) (ArrowFunction)
- [registerWorldViewIpc.unassign](<worldview-ipc.cjs.md#s-a2dc33998f198d56>) (ArrowFunction)
- [registerWorldViewIpc.reveal](<worldview-ipc.cjs.md#s-0771a8eee4fcfbba>) (ArrowFunction)
- [registerWorldViewIpc.&lt;anonymous@56:44&gt;](<worldview-ipc.cjs.md#s-f25fd49279fde9e3>) (ArrowFunction)

<a id="s-ed467b4c0b047c43"></a>

## electron/core/ipc/worldview-ipc.cjs

[electron/core/ipc/worldview-ipc.cjs:1](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L1>) · Module · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- require — module-loader; [electron/core/ipc/worldview-ipc.cjs:1](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L1>)
- require — module-loader; [electron/core/ipc/worldview-ipc.cjs:2](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L2>)
- require — module-loader; [electron/core/ipc/worldview-ipc.cjs:3](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L3>)
- require — module-loader; [electron/core/ipc/worldview-ipc.cjs:4](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L4>)
- require — module-loader; [electron/core/ipc/worldview-ipc.cjs:5](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L5>)

**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-820a552f500a2bc1"></a>

## registerWorldViewIpc

[electron/core/ipc/worldview-ipc.cjs:8](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L8>) · FunctionDeclaration · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

Registers core Entity, connector, Markdown Knowledge Card, and Backend Identity inspector operations.

Purpose evidence: jsdoc.

Exported as: registerWorldViewIpc ([electron/core/ipc/worldview-ipc.cjs:1](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L1>)).

Lexical owner: [electron/core/ipc/worldview-ipc.cjs](<worldview-ipc.cjs.md#s-ed467b4c0b047c43>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| trustedIpc | any | compiler-inferred | required |
| getRoot | any | compiler-inferred | required |
| shell | any | compiler-inferred | required |
| clipboard | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldViewService.constructor](<../../domains/worldview/services/WorldViewService.cjs.md#s-1e8ff3665f91cbf2>) — [electron/core/ipc/worldview-ipc.cjs:10](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L10>)
- [EntityService.constructor](<../../domains/entity/services/EntityService.cjs.md#s-a2eab88e993348f3>) — [electron/core/ipc/worldview-ipc.cjs:11](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L11>)

**Called by (statically resolved):**

- [&lt;anonymous@9:83&gt;](<worldview-ipc.test.cjs.md#s-5112391469c89162>) — [electron/core/ipc/worldview-ipc.test.cjs:15](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L15>)
- [&lt;anonymous@156:82&gt;](<../../domains/entity/tests/entity-repository.test.cjs.md#s-dec0dca271c33e37>) — [electron/domains/entity/tests/entity-repository.test.cjs:161](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L161>)
- [&lt;anonymous@328:92&gt;](<../../domains/worldview/tests/worldview-domain.test.cjs.md#s-a99f92d221b5ce7c>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:331](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L331>)
- [&lt;anonymous@163:22&gt;](<../../main.cjs.md#s-2232a6bfcb723f81>) — [electron/main.cjs:170](<../../../../../../../electron/main.cjs#L170>)

Unresolved / external call sites: 2.

- Object.entries — external-or-dynamic-dispatch; [electron/core/ipc/worldview-ipc.cjs:55](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L55>)
- trustedIpc.handle — external-or-dynamic-dispatch; [electron/core/ipc/worldview-ipc.cjs:56](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L56>)

**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:15](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L15>) — static-call-site; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:161](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L161>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:331](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L331>) — static-call-site; coverage not established.
- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-2f15c5bb3b6d1911"></a>

## registerWorldViewIpc.authorization

[electron/core/ipc/worldview-ipc.cjs:9](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L9>) · FunctionDeclaration · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| { root } | { root: any; } | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- path.resolve — external-or-dynamic-dispatch; [electron/core/ipc/worldview-ipc.cjs:9](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L9>)
- path.resolve — external-or-dynamic-dispatch; [electron/core/ipc/worldview-ipc.cjs:9](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L9>)
- getRoot — external-or-dynamic-dispatch; [electron/core/ipc/worldview-ipc.cjs:9](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L9>)

**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-283f7f5c9bfa8b2e"></a>

## registerWorldViewIpc.inspectIdentity

[electron/core/ipc/worldview-ipc.cjs:12](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L12>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| operation | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [inspect](<../../domains/knowledge/backend-identity-service.cjs.md#s-ce9a187a9463c465>) — [electron/core/ipc/worldview-ipc.cjs:13](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L13>)

**Called by (statically resolved):**

- [registerWorldViewIpc."identity-copy"](<worldview-ipc.cjs.md#s-8fec750c16d706d2>) — [electron/core/ipc/worldview-ipc.cjs:20](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L20>)
- [registerWorldViewIpc."identity-status"](<worldview-ipc.cjs.md#s-5533f8434bb36ecc>) — [electron/core/ipc/worldview-ipc.cjs:25](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L25>)
- [registerWorldViewIpc."identity-generate"](<worldview-ipc.cjs.md#s-290b88147803da8b>) — [electron/core/ipc/worldview-ipc.cjs:26](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L26>)
- [registerWorldViewIpc."identity-chunks"](<worldview-ipc.cjs.md#s-03f7b74aec7b4bd9>) — [electron/core/ipc/worldview-ipc.cjs:27](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L27>)
- [registerWorldViewIpc."identity-capabilities"](<worldview-ipc.cjs.md#s-b05545310f6671dd>) — [electron/core/ipc/worldview-ipc.cjs:28](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L28>)

Unresolved / external call sites: 1.

- require — module-loader; [electron/core/ipc/worldview-ipc.cjs:13](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L13>)

**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-8fec750c16d706d2"></a>

## registerWorldViewIpc."identity-copy"

[electron/core/ipc/worldview-ipc.cjs:15](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L15>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [registerWorldViewIpc.inspectIdentity](<worldview-ipc.cjs.md#s-283f7f5c9bfa8b2e>) — [electron/core/ipc/worldview-ipc.cjs:20](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L20>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- Error — external-or-dynamic-dispatch; [electron/core/ipc/worldview-ipc.cjs:16](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L16>)
- Error — external-or-dynamic-dispatch; [electron/core/ipc/worldview-ipc.cjs:19](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L19>)
- clipboard.writeText — external-or-dynamic-dispatch; [electron/core/ipc/worldview-ipc.cjs:22](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L22>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/core/ipc/worldview-ipc.cjs:22](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L22>)

**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-5533f8434bb36ecc"></a>

## registerWorldViewIpc."identity-status"

[electron/core/ipc/worldview-ipc.cjs:25](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L25>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [registerWorldViewIpc.inspectIdentity](<worldview-ipc.cjs.md#s-283f7f5c9bfa8b2e>) — [electron/core/ipc/worldview-ipc.cjs:25](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L25>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-290b88147803da8b"></a>

## registerWorldViewIpc."identity-generate"

[electron/core/ipc/worldview-ipc.cjs:26](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L26>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [registerWorldViewIpc.inspectIdentity](<worldview-ipc.cjs.md#s-283f7f5c9bfa8b2e>) — [electron/core/ipc/worldview-ipc.cjs:26](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L26>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-03f7b74aec7b4bd9"></a>

## registerWorldViewIpc."identity-chunks"

[electron/core/ipc/worldview-ipc.cjs:27](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L27>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [registerWorldViewIpc.inspectIdentity](<worldview-ipc.cjs.md#s-283f7f5c9bfa8b2e>) — [electron/core/ipc/worldview-ipc.cjs:27](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L27>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-b05545310f6671dd"></a>

## registerWorldViewIpc."identity-capabilities"

[electron/core/ipc/worldview-ipc.cjs:28](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L28>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [registerWorldViewIpc.inspectIdentity](<worldview-ipc.cjs.md#s-283f7f5c9bfa8b2e>) — [electron/core/ipc/worldview-ipc.cjs:28](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L28>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-58b3bbfe11c14d67"></a>

## registerWorldViewIpc."knowledge-note"

[electron/core/ipc/worldview-ipc.cjs:29](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L29>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [saveKnowledgeNote](<../../domains/knowledge/knowledge-store.cjs.md#s-0374b9b66dbd945c>) — [electron/core/ipc/worldview-ipc.cjs:29](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L29>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-e0e88093d9e8f4f8"></a>

## registerWorldViewIpc."connector-create"

[electron/core/ipc/worldview-ipc.cjs:30](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L30>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldViewService.createConnection](<../../domains/worldview/services/WorldViewService.cjs.md#s-59ad55cf2312518c>) — [electron/core/ipc/worldview-ipc.cjs:30](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L30>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-49d7c075ffac1f77"></a>

## registerWorldViewIpc."connector-update"

[electron/core/ipc/worldview-ipc.cjs:31](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L31>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldViewService.updateConnection](<../../domains/worldview/services/WorldViewService.cjs.md#s-bf9efb3d2453cacd>) — [electron/core/ipc/worldview-ipc.cjs:31](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L31>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-05b9cf7a96296d47"></a>

## registerWorldViewIpc."connector-delete"

[electron/core/ipc/worldview-ipc.cjs:32](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L32>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldViewService.disconnect](<../../domains/worldview/services/WorldViewService.cjs.md#s-2486ee0c7a4665d4>) — [electron/core/ipc/worldview-ipc.cjs:32](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L32>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-5a8f3387ecfc03c0"></a>

## registerWorldViewIpc."knowledge-load"

[electron/core/ipc/worldview-ipc.cjs:33](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L33>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [readKnowledgeIndex](<../../domains/knowledge/knowledge-store.cjs.md#s-4c0c3edfce30b184>) — [electron/core/ipc/worldview-ipc.cjs:33](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L33>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-3dee6a1417ec751b"></a>

## registerWorldViewIpc."knowledge-draft"

[electron/core/ipc/worldview-ipc.cjs:34](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L34>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [saveKnowledgeIndex](<../../domains/knowledge/knowledge-store.cjs.md#s-f5cf3fded367d084>) — [electron/core/ipc/worldview-ipc.cjs:34](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L34>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-73865e0cab6f55d7"></a>

## registerWorldViewIpc."knowledge-validate"

[electron/core/ipc/worldview-ipc.cjs:35](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L35>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [validateKnowledgeIndex](<../../domains/knowledge/knowledge-store.cjs.md#s-1a5da3a57f3f493c>) — [electron/core/ipc/worldview-ipc.cjs:35](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L35>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-629b8787b3039fc4"></a>

## registerWorldViewIpc."knowledge-apply"

[electron/core/ipc/worldview-ipc.cjs:36](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L36>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [saveKnowledgeIndex](<../../domains/knowledge/knowledge-store.cjs.md#s-f5cf3fded367d084>) — [electron/core/ipc/worldview-ipc.cjs:36](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L36>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-81ac28b719a8d551"></a>

## registerWorldViewIpc."knowledge-preview"

[electron/core/ipc/worldview-ipc.cjs:37](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L37>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [previewKnowledgeSource](<../../domains/knowledge/knowledge-store.cjs.md#s-a88534ef3749fde8>) — [electron/core/ipc/worldview-ipc.cjs:37](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L37>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-d5a23fbe1c3ce54d"></a>

## registerWorldViewIpc."knowledge-reveal"

[electron/core/ipc/worldview-ipc.cjs:38](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L38>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [resolveKnowledgeSource](<../../domains/knowledge/knowledge-source-access.cjs.md#s-533d0fd9803550f8>) — [electron/core/ipc/worldview-ipc.cjs:39](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L39>)
- [statVaultSource](<../../domains/universe/vault-service.cjs.md#s-714a6e51f635952a>) — [electron/core/ipc/worldview-ipc.cjs:40](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L40>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- shell.showItemInFolder — external-or-dynamic-dispatch; [electron/core/ipc/worldview-ipc.cjs:41](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L41>)

**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-162c399206d1a92a"></a>

## registerWorldViewIpc.load

[electron/core/ipc/worldview-ipc.cjs:43](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L43>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldViewService.load](<../../domains/worldview/services/WorldViewService.cjs.md#s-9a49a0d9bfeaa0c2>) — [electron/core/ipc/worldview-ipc.cjs:43](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L43>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-c6a9015516d56860"></a>

## registerWorldViewIpc.save

[electron/core/ipc/worldview-ipc.cjs:44](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L44>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldViewService.saveChip](<../../domains/worldview/services/WorldViewService.cjs.md#s-6cf167a187c419b7>) — [electron/core/ipc/worldview-ipc.cjs:44](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L44>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-45e4902472925a66"></a>

## registerWorldViewIpc.delete

[electron/core/ipc/worldview-ipc.cjs:45](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L45>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldViewService.removeEntity](<../../domains/worldview/services/WorldViewService.cjs.md#s-b2761547de1733a5>) — [electron/core/ipc/worldview-ipc.cjs:45](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L45>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-0aa80155a541eef1"></a>

## registerWorldViewIpc.list

[electron/core/ipc/worldview-ipc.cjs:46](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L46>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [listVaultMetadata](<../../domains/universe/vault-service.cjs.md#s-a79190f93f10cebe>) — [electron/core/ipc/worldview-ipc.cjs:46](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L46>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-bedcec8d5ed8ff6d"></a>

## registerWorldViewIpc.assign

[electron/core/ipc/worldview-ipc.cjs:47](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L47>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [EntityService.assignSources](<../../domains/entity/services/EntityService.cjs.md#s-37bb8f6e632e75c6>) — [electron/core/ipc/worldview-ipc.cjs:47](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L47>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-a2dc33998f198d56"></a>

## registerWorldViewIpc.unassign

[electron/core/ipc/worldview-ipc.cjs:48](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L48>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [EntityService.unassignSource](<../../domains/entity/services/EntityService.cjs.md#s-3811f22ee35e161e>) — [electron/core/ipc/worldview-ipc.cjs:48](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L48>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-0771a8eee4fcfbba"></a>

## registerWorldViewIpc.reveal

[electron/core/ipc/worldview-ipc.cjs:49](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L49>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [statVaultSource](<../../domains/universe/vault-service.cjs.md#s-714a6e51f635952a>) — [electron/core/ipc/worldview-ipc.cjs:50](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L50>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- source.stats.isFile — external-or-dynamic-dispatch; [electron/core/ipc/worldview-ipc.cjs:51](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L51>)
- Error — external-or-dynamic-dispatch; [electron/core/ipc/worldview-ipc.cjs:51](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L51>)
- shell.showItemInFolder — external-or-dynamic-dispatch; [electron/core/ipc/worldview-ipc.cjs:52](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L52>)

**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.

<a id="s-f25fd49279fde9e3"></a>

## registerWorldViewIpc.&lt;anonymous@56:44&gt;

[electron/core/ipc/worldview-ipc.cjs:56](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L56>) · ArrowFunction · production · [WorldView desktop IPC](<../../../../../modules/worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [registerWorldViewIpc](<worldview-ipc.cjs.md#s-820a552f500a2bc1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| _ | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- getRoot — external-or-dynamic-dispatch; [electron/core/ipc/worldview-ipc.cjs:58](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L58>)
- path.resolve — external-or-dynamic-dispatch; [electron/core/ipc/worldview-ipc.cjs:59](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L59>)
- path.resolve — external-or-dynamic-dispatch; [electron/core/ipc/worldview-ipc.cjs:59](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L59>)
- Error — external-or-dynamic-dispatch; [electron/core/ipc/worldview-ipc.cjs:60](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L60>)
- operation — external-or-dynamic-dispatch; [electron/core/ipc/worldview-ipc.cjs:61](<../../../../../../../electron/core/ipc/worldview-ipc.cjs#L61>)

**Related tests / acceptance harnesses:**

- [electron/core/ipc/worldview-ipc.test.cjs:6](<../../../../../../../electron/core/ipc/worldview-ipc.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/domains/entity/tests/entity-repository.test.cjs:9](<../../../../../../../electron/domains/entity/tests/entity-repository.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:14](<../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L14>) — file-import-only; coverage not established.
