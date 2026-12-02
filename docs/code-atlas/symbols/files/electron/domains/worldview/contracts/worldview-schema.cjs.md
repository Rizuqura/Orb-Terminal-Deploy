# electron/domains/worldview/contracts/worldview-schema.cjs: symbols

[Atlas](<../../../../../../README.md>) / [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>) / [electron/domains/worldview/contracts/worldview-schema.cjs:1](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/worldview/contracts/worldview-schema.cjs](<worldview-schema.cjs.md#s-08a2eb900a56dc7c>) (Module)
- [identifier](<worldview-schema.cjs.md#s-598890728e7c0496>) (SchemaBinding)
- [position](<worldview-schema.cjs.md#s-f1f6beb42086c656>) (SchemaBinding)
- [legacyAnchorId](<worldview-schema.cjs.md#s-af952350ce556ea7>) (SchemaBinding)
- [connectorFields](<worldview-schema.cjs.md#s-7bd584e74e482321>) (SchemaBinding)
- [connectorRecordSchema](<worldview-schema.cjs.md#s-70ee3845079464b7>) (FunctionDeclaration)
- [connectorRecordSchema.&lt;anonymous@27:7&gt;](<worldview-schema.cjs.md#s-8565d37833f62588>) (ArrowFunction)
- [connectorSchema](<worldview-schema.cjs.md#s-248eb30c7aedaa55>) (SchemaBinding)
- [legacyConnectorSchema](<worldview-schema.cjs.md#s-fa9eb6eaedd01c49>) (VariableDeclaration)
- [connectionSchema](<worldview-schema.cjs.md#s-845f213f77cfdabd>) (SchemaBinding)

<a id="s-08a2eb900a56dc7c"></a>

## electron/domains/worldview/contracts/worldview-schema.cjs

[electron/domains/worldview/contracts/worldview-schema.cjs:1](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L1>) · Module · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- require — module-loader; [electron/domains/worldview/contracts/worldview-schema.cjs:1](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L1>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-598890728e7c0496"></a>

## identifier

[electron/domains/worldview/contracts/worldview-schema.cjs:2](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L2>) · SchemaBinding · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: identifier ([electron/domains/worldview/contracts/worldview-schema.cjs:1](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L1>)).

Lexical owner: [electron/domains/worldview/contracts/worldview-schema.cjs](<worldview-schema.cjs.md#s-08a2eb900a56dc7c>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- z.string().regex — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:2](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L2>)
- z.string — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:2](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L2>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f1f6beb42086c656"></a>

## position

[electron/domains/worldview/contracts/worldview-schema.cjs:3](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L3>) · SchemaBinding · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: position ([electron/domains/worldview/contracts/worldview-schema.cjs:1](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L1>)).

Lexical owner: [electron/domains/worldview/contracts/worldview-schema.cjs](<worldview-schema.cjs.md#s-08a2eb900a56dc7c>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 10.

- z .object({ x: z.number().finite().min(-1e9).max(1e9), y: z.number().finite().min(-1e9).max(1e9), }) .strict — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:3](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L3>)
- z .object — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:3](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L3>)
- z.number().finite().min(-1e9).max — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:5](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L5>)
- z.number().finite().min — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:5](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L5>)
- z.number().finite — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:5](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L5>)
- z.number — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:5](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L5>)
- z.number().finite().min(-1e9).max — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:6](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L6>)
- z.number().finite().min — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:6](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L6>)
- 2 additional sites in [symbol-index.json](<../../../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-af952350ce556ea7"></a>

## legacyAnchorId

[electron/domains/worldview/contracts/worldview-schema.cjs:9](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L9>) · SchemaBinding · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/worldview/contracts/worldview-schema.cjs](<worldview-schema.cjs.md#s-08a2eb900a56dc7c>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- z.enum — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:9](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L9>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7bd584e74e482321"></a>

## connectorFields

[electron/domains/worldview/contracts/worldview-schema.cjs:10](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L10>) · SchemaBinding · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/worldview/contracts/worldview-schema.cjs](<worldview-schema.cjs.md#s-08a2eb900a56dc7c>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 7.

- z.string().trim().min(1).max — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:14](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L14>)
- z.string().trim().min — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:14](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L14>)
- z.string().trim — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:14](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L14>)
- z.string — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:14](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L14>)
- z.string().max — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:15](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L15>)
- z.string — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:15](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L15>)
- z.enum — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:16](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L16>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-70ee3845079464b7"></a>

## connectorRecordSchema

[electron/domains/worldview/contracts/worldview-schema.cjs:18](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L18>) · FunctionDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/worldview/contracts/worldview-schema.cjs](<worldview-schema.cjs.md#s-08a2eb900a56dc7c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| sourcePortId | any | compiler-inferred | required |
| targetPortId | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [connectorSchema](<worldview-schema.cjs.md#s-248eb30c7aedaa55>) — [electron/domains/worldview/contracts/worldview-schema.cjs:31](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L31>)
- [legacyConnectorSchema](<worldview-schema.cjs.md#s-fa9eb6eaedd01c49>) — [electron/domains/worldview/contracts/worldview-schema.cjs:36](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L36>)

Unresolved / external call sites: 3.

- z .object({ ...connectorFields, sourcePortId, targetPortId, }) .strict() .refine — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:19](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L19>)
- z .object({ ...connectorFields, sourcePortId, targetPortId, }) .strict — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:19](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L19>)
- z .object — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:19](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L19>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8565d37833f62588"></a>

## connectorRecordSchema.&lt;anonymous@27:7&gt;

[electron/domains/worldview/contracts/worldview-schema.cjs:27](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L27>) · ArrowFunction · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [connectorRecordSchema](<worldview-schema.cjs.md#s-70ee3845079464b7>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-248eb30c7aedaa55"></a>

## connectorSchema

[electron/domains/worldview/contracts/worldview-schema.cjs:31](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L31>) · SchemaBinding · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: connectorSchema ([electron/domains/worldview/contracts/worldview-schema.cjs:1](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L1>)).

Lexical owner: [electron/domains/worldview/contracts/worldview-schema.cjs](<worldview-schema.cjs.md#s-08a2eb900a56dc7c>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

- [connectorRecordSchema](<worldview-schema.cjs.md#s-70ee3845079464b7>) — [electron/domains/worldview/contracts/worldview-schema.cjs:31](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L31>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- z.literal — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:32](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L32>)
- z.literal — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:33](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L33>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-fa9eb6eaedd01c49"></a>

## legacyConnectorSchema

[electron/domains/worldview/contracts/worldview-schema.cjs:36](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L36>) · VariableDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: legacyConnectorSchema ([electron/domains/worldview/contracts/worldview-schema.cjs:1](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L1>)).

Lexical owner: [electron/domains/worldview/contracts/worldview-schema.cjs](<worldview-schema.cjs.md#s-08a2eb900a56dc7c>).

**Calls (statically resolved):**

- [connectorRecordSchema](<worldview-schema.cjs.md#s-70ee3845079464b7>) — [electron/domains/worldview/contracts/worldview-schema.cjs:36](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L36>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-845f213f77cfdabd"></a>

## connectionSchema

[electron/domains/worldview/contracts/worldview-schema.cjs:40](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L40>) · SchemaBinding · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: connectionSchema ([electron/domains/worldview/contracts/worldview-schema.cjs:1](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L1>)).

Lexical owner: [electron/domains/worldview/contracts/worldview-schema.cjs](<worldview-schema.cjs.md#s-08a2eb900a56dc7c>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 17.

- z .object({ id: identifier, source: z .object({ entityId: identifier, portId: z.literal("output"), }) .strict(), target: z .object({ entityId: identifier, portId: z.literal("input" — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:40](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L40>)
- z .object — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:40](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L40>)
- z .object({ entityId: identifier, portId: z.literal("output"), }) .strict — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:43](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L43>)
- z .object — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:43](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L43>)
- z.literal — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:46](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L46>)
- z .object({ entityId: identifier, portId: z.literal("input"), }) .strict — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:49](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L49>)
- z .object — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:49](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L49>)
- z.literal — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:52](<../../../../../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L52>)
- 9 additional sites in [symbol-index.json](<../../../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
