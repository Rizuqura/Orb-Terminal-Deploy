# electron/ai/llm-front-office/experiment-contracts.cjs: symbols

[Atlas](<../../../../../README.md>) / [Retained AI runtime](<../../../../../modules/ai-runtime.md>) / [electron/ai/llm-front-office/experiment-contracts.cjs:1](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/ai/llm-front-office/experiment-contracts.cjs](<experiment-contracts.cjs.md#s-be7d3013d8cd6ac8>) (Module)
- [id](<experiment-contracts.cjs.md#s-2ca83f59d4d42046>) (SchemaBinding)
- [modelId](<experiment-contracts.cjs.md#s-e9e410c16e3a01be>) (SchemaBinding)
- [modelId.&lt;anonymous@15:11&gt;](<experiment-contracts.cjs.md#s-78416da2394f53e3>) (ArrowFunction)
- [provider](<experiment-contracts.cjs.md#s-114bb1b4f848fa8f>) (SchemaBinding)
- [deploymentId](<experiment-contracts.cjs.md#s-fff34021696e15fa>) (SchemaBinding)
- [finite](<experiment-contracts.cjs.md#s-c3835dd06edcf101>) (SchemaBinding)
- [tokens](<experiment-contracts.cjs.md#s-6524e3f8d9a6d029>) (SchemaBinding)
- [capability](<experiment-contracts.cjs.md#s-e2ebe8e8f2b27b18>) (SchemaBinding)
- [nullableCount](<experiment-contracts.cjs.md#s-676e4e6d74362b77>) (SchemaBinding)
- [configSchema](<experiment-contracts.cjs.md#s-2b0840364244df29>) (SchemaBinding)
- [configSchema.&lt;anonymous@49:19&gt;](<experiment-contracts.cjs.md#s-c4c2def25a9e10f6>) (ArrowFunction)
- [configSchema.&lt;anonymous@49:19&gt;.&lt;anonymous@49:48&gt;](<experiment-contracts.cjs.md#s-44e180e00c389b94>) (ArrowFunction)
- [configSchema.&lt;anonymous@88:11&gt;](<experiment-contracts.cjs.md#s-c72c3caeede3e695>) (ArrowFunction)
- [profileSchema](<experiment-contracts.cjs.md#s-b3ad8e99e1e13fe5>) (SchemaBinding)
- [evidenceSchema](<experiment-contracts.cjs.md#s-22e7f978f8dba7b4>) (SchemaBinding)
- [errorSchema](<experiment-contracts.cjs.md#s-3e6974c5bf2bf3c2>) (SchemaBinding)
- [messageSchema](<experiment-contracts.cjs.md#s-8aa158ac20902c9d>) (SchemaBinding)
- [conversationSchema](<experiment-contracts.cjs.md#s-224ea2f513d8c129>) (SchemaBinding)
- [requestSchema](<experiment-contracts.cjs.md#s-b5fd47266ceb873a>) (SchemaBinding)
- [validateConfig](<experiment-contracts.cjs.md#s-ba8deea41288e5d6>) (FunctionDeclaration)
- [defaultConfig](<experiment-contracts.cjs.md#s-34da979e2a21b4c8>) (FunctionDeclaration)

<a id="s-be7d3013d8cd6ac8"></a>

## electron/ai/llm-front-office/experiment-contracts.cjs

[electron/ai/llm-front-office/experiment-contracts.cjs:1](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L1>) · Module · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- require — module-loader; [electron/ai/llm-front-office/experiment-contracts.cjs:3](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L3>)
- require — module-loader; [electron/ai/llm-front-office/experiment-contracts.cjs:4](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L4>)
- z.iso.datetime — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:25](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L25>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-2ca83f59d4d42046"></a>

## id

[electron/ai/llm-front-office/experiment-contracts.cjs:5](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L5>) · SchemaBinding · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: id ([electron/ai/llm-front-office/experiment-contracts.cjs:1](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L1>)).

Lexical owner: [electron/ai/llm-front-office/experiment-contracts.cjs](<experiment-contracts.cjs.md#s-be7d3013d8cd6ac8>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- z .string() .min(1) .max(128) .regex — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:5](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L5>)
- z .string() .min(1) .max — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:5](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L5>)
- z .string() .min — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:5](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L5>)
- z .string — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:5](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L5>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-e9e410c16e3a01be"></a>

## modelId

[electron/ai/llm-front-office/experiment-contracts.cjs:10](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L10>) · SchemaBinding · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: modelId ([electron/ai/llm-front-office/experiment-contracts.cjs:1](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L1>)).

Lexical owner: [electron/ai/llm-front-office/experiment-contracts.cjs](<experiment-contracts.cjs.md#s-be7d3013d8cd6ac8>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- z .string() .min(1) .max(200) .regex(/^~?&#91;A-Za-z0-9&#93;&#91;A-Za-z0-9._:/-&#93;*$/) .refine — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:10](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L10>)
- z .string() .min(1) .max(200) .regex — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:10](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L10>)
- z .string() .min(1) .max — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:10](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L10>)
- z .string() .min — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:10](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L10>)
- z .string — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:10](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L10>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-78416da2394f53e3"></a>

## modelId.&lt;anonymous@15:11&gt;

[electron/ai/llm-front-office/experiment-contracts.cjs:15](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L15>) · ArrowFunction · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [modelId](<experiment-contracts.cjs.md#s-e9e410c16e3a01be>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| v | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- v.includes — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:15](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L15>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-114bb1b4f848fa8f"></a>

## provider

[electron/ai/llm-front-office/experiment-contracts.cjs:16](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L16>) · SchemaBinding · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: provider ([electron/ai/llm-front-office/experiment-contracts.cjs:1](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L1>)).

Lexical owner: [electron/ai/llm-front-office/experiment-contracts.cjs](<experiment-contracts.cjs.md#s-be7d3013d8cd6ac8>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- z.enum — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:16](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L16>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-fff34021696e15fa"></a>

## deploymentId

[electron/ai/llm-front-office/experiment-contracts.cjs:17](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L17>) · SchemaBinding · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: deploymentId ([electron/ai/llm-front-office/experiment-contracts.cjs:1](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L1>)).

Lexical owner: [electron/ai/llm-front-office/experiment-contracts.cjs](<experiment-contracts.cjs.md#s-be7d3013d8cd6ac8>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- z .string() .min(1) .max(240) .regex — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:17](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L17>)
- z .string() .min(1) .max — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:17](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L17>)
- z .string() .min — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:17](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L17>)
- z .string — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:17](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L17>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-c3835dd06edcf101"></a>

## finite

[electron/ai/llm-front-office/experiment-contracts.cjs:22](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L22>) · SchemaBinding · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/llm-front-office/experiment-contracts.cjs](<experiment-contracts.cjs.md#s-be7d3013d8cd6ac8>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- z.number().finite().nonnegative — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:22](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L22>)
- z.number().finite — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:22](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L22>)
- z.number — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:22](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L22>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-6524e3f8d9a6d029"></a>

## tokens

[electron/ai/llm-front-office/experiment-contracts.cjs:23](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L23>) · SchemaBinding · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/llm-front-office/experiment-contracts.cjs](<experiment-contracts.cjs.md#s-be7d3013d8cd6ac8>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- z.number().int().positive().max — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:23](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L23>)
- z.number().int().positive — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:23](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L23>)
- z.number().int — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:23](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L23>)
- z.number — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:23](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L23>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-e2ebe8e8f2b27b18"></a>

## capability

[electron/ai/llm-front-office/experiment-contracts.cjs:24](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L24>) · SchemaBinding · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/llm-front-office/experiment-contracts.cjs](<experiment-contracts.cjs.md#s-be7d3013d8cd6ac8>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- z.union — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:24](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L24>)
- z.boolean — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:24](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L24>)
- z.literal — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:24](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L24>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-676e4e6d74362b77"></a>

## nullableCount

[electron/ai/llm-front-office/experiment-contracts.cjs:26](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L26>) · SchemaBinding · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: nullableCount ([electron/ai/llm-front-office/experiment-contracts.cjs:1](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L1>)).

Lexical owner: [electron/ai/llm-front-office/experiment-contracts.cjs](<experiment-contracts.cjs.md#s-be7d3013d8cd6ac8>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- z.number().int().nonnegative().nullable — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:26](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L26>)
- z.number().int().nonnegative — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:26](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L26>)
- z.number().int — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:26](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L26>)
- z.number — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:26](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L26>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-2b0840364244df29"></a>

## configSchema

[electron/ai/llm-front-office/experiment-contracts.cjs:27](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L27>) · SchemaBinding · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/llm-front-office/experiment-contracts.cjs](<experiment-contracts.cjs.md#s-be7d3013d8cd6ac8>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 75.

- z .object({ schemaVersion: z.literal(1), enabled: z.boolean(), routing: z .object({ mode: z.enum(&#91;"manual", "auto"&#93;), priority: z.enum(&#91;"balanced", "quality", "cost", "speed"&#93;), se — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:27](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L27>)
- z .object({ schemaVersion: z.literal(1), enabled: z.boolean(), routing: z .object({ mode: z.enum(&#91;"manual", "auto"&#93;), priority: z.enum(&#91;"balanced", "quality", "cost", "speed"&#93;), se — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:27](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L27>)
- z .object — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:27](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L27>)
- z.literal — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:29](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L29>)
- z.boolean — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:30](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L30>)
- z .object({ mode: z.enum(&#91;"manual", "auto"&#93;), priority: z.enum(&#91;"balanced", "quality", "cost", "speed"&#93;), selectedDeploymentId: deploymentId.nullable(), allowedProviders: z.array(p — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:31](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L31>)
- z .object — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:31](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L31>)
- z.enum — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:33](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L33>)
- 67 additional sites in [symbol-index.json](<../../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-c4c2def25a9e10f6"></a>

## configSchema.&lt;anonymous@49:19&gt;

[electron/ai/llm-front-office/experiment-contracts.cjs:49](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L49>) · ArrowFunction · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [configSchema](<experiment-contracts.cjs.md#s-2b0840364244df29>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| w | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- Object.values(w).some — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:49](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L49>)
- Object.values — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:49](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L49>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-44e180e00c389b94"></a>

## configSchema.&lt;anonymous@49:19&gt;.&lt;anonymous@49:48&gt;

[electron/ai/llm-front-office/experiment-contracts.cjs:49](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L49>) · ArrowFunction · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [configSchema.&lt;anonymous@49:19&gt;](<experiment-contracts.cjs.md#s-c4c2def25a9e10f6>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| v | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-c72c3caeede3e695"></a>

## configSchema.&lt;anonymous@88:11&gt;

[electron/ai/llm-front-office/experiment-contracts.cjs:88](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L88>) · ArrowFunction · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [configSchema](<experiment-contracts.cjs.md#s-2b0840364244df29>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| v | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-b3ad8e99e1e13fe5"></a>

## profileSchema

[electron/ai/llm-front-office/experiment-contracts.cjs:89](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L89>) · SchemaBinding · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: profileSchema ([electron/ai/llm-front-office/experiment-contracts.cjs:1](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L1>)).

Lexical owner: [electron/ai/llm-front-office/experiment-contracts.cjs](<experiment-contracts.cjs.md#s-be7d3013d8cd6ac8>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 26.

- z .object({ deploymentId, modelId, logicalModelId: modelId, providerId: provider, label: z.string().min(1).max(300), inputModalities: z.array(z.string().max(30)).max(10), outputMod — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:89](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L89>)
- z .object — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:89](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L89>)
- z.string().min(1).max — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:95](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L95>)
- z.string().min — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:95](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L95>)
- z.string — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:95](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L95>)
- z.array(z.string().max(30)).max — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:96](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L96>)
- z.array — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:96](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L96>)
- z.string().max — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:96](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L96>)
- 18 additional sites in [symbol-index.json](<../../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-22e7f978f8dba7b4"></a>

## evidenceSchema

[electron/ai/llm-front-office/experiment-contracts.cjs:118](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L118>) · SchemaBinding · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: evidenceSchema ([electron/ai/llm-front-office/experiment-contracts.cjs:1](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L1>)).

Lexical owner: [electron/ai/llm-front-office/experiment-contracts.cjs](<experiment-contracts.cjs.md#s-be7d3013d8cd6ac8>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 26.

- z .object({ deploymentId, modelVersion: modelId, task: z.enum(&#91;"general", "finance", "format", "retrieval", "conversation"&#93;), benchmark: z.string().min(1).max(128), dataset: z.stri — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:118](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L118>)
- z .object — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:118](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L118>)
- z.enum — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:122](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L122>)
- z.string().min(1).max — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:123](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L123>)
- z.string().min — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:123](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L123>)
- z.string — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:123](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L123>)
- z.string().min(1).max — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:124](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L124>)
- z.string().min — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:124](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L124>)
- 18 additional sites in [symbol-index.json](<../../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-3e6974c5bf2bf3c2"></a>

## errorSchema

[electron/ai/llm-front-office/experiment-contracts.cjs:141](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L141>) · SchemaBinding · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/llm-front-office/experiment-contracts.cjs](<experiment-contracts.cjs.md#s-be7d3013d8cd6ac8>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 8.

- z.object — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:141](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L141>)
- z.string().max — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:142](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L142>)
- z.string — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:142](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L142>)
- z.string().max — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:143](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L143>)
- z.string — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:143](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L143>)
- z.record — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:144](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L144>)
- z.string — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:144](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L144>)
- z.unknown — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:144](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L144>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-8aa158ac20902c9d"></a>

## messageSchema

[electron/ai/llm-front-office/experiment-contracts.cjs:146](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L146>) · SchemaBinding · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/llm-front-office/experiment-contracts.cjs](<experiment-contracts.cjs.md#s-be7d3013d8cd6ac8>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 10.

- z .object({ id, conversationId: id, role: z.enum(&#91;"user", "assistant"&#93;), content: z.string().min(1).max(2000000), createdAt: date, runId: id.optional(), userMessageId: id.optional( — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:146](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L146>)
- z .object — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:146](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L146>)
- z.enum — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:150](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L150>)
- z.string().min(1).max — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:151](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L151>)
- z.string().min — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:151](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L151>)
- z.string — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:151](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L151>)
- id.optional — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:153](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L153>)
- id.optional — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:154](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L154>)
- 2 additional sites in [symbol-index.json](<../../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-224ea2f513d8c129"></a>

## conversationSchema

[electron/ai/llm-front-office/experiment-contracts.cjs:159](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L159>) · SchemaBinding · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: conversationSchema ([electron/ai/llm-front-office/experiment-contracts.cjs:1](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L1>)).

Lexical owner: [electron/ai/llm-front-office/experiment-contracts.cjs](<experiment-contracts.cjs.md#s-be7d3013d8cd6ac8>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 16.

- z .object({ schemaVersion: z.literal(5), mode: z.literal("front-office"), id, title: z.string().min(1).max(120), createdAt: date, updatedAt: date, selection: deploymentId.nullable( — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:159](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L159>)
- z .object — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:159](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L159>)
- z.literal — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:161](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L161>)
- z.literal — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:162](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L162>)
- z.string().min(1).max — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:164](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L164>)
- z.string().min — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:164](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L164>)
- z.string — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:164](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L164>)
- deploymentId.nullable — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:167](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L167>)
- 8 additional sites in [symbol-index.json](<../../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-b5fd47266ceb873a"></a>

## requestSchema

[electron/ai/llm-front-office/experiment-contracts.cjs:190](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L190>) · SchemaBinding · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: requestSchema ([electron/ai/llm-front-office/experiment-contracts.cjs:1](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L1>)).

Lexical owner: [electron/ai/llm-front-office/experiment-contracts.cjs](<experiment-contracts.cjs.md#s-be7d3013d8cd6ac8>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 11.

- z .object({ conversationId: id, requestId: id, userMessage: z.string().trim().min(1).max(200000), transport: z.literal("direct").default("direct"), task: z .enum(&#91;"general", "finan — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:190](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L190>)
- z .object — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:190](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L190>)
- z.string().trim().min(1).max — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:194](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L194>)
- z.string().trim().min — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:194](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L194>)
- z.string().trim — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:194](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L194>)
- z.string — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:194](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L194>)
- z.literal("direct").default — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:195](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L195>)
- z.literal — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:195](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L195>)
- 3 additional sites in [symbol-index.json](<../../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-ba8deea41288e5d6"></a>

## validateConfig

[electron/ai/llm-front-office/experiment-contracts.cjs:204](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L204>) · FunctionDeclaration · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

Validate complete non-secret configuration; no silent unknown fields.

Purpose evidence: jsdoc.

Exported as: validateConfig ([electron/ai/llm-front-office/experiment-contracts.cjs:1](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L1>)).

Lexical owner: [electron/ai/llm-front-office/experiment-contracts.cjs](<experiment-contracts.cjs.md#s-be7d3013d8cd6ac8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parse](<../../shared/validation.cjs.md#s-f29367528a73f24d>) — [electron/ai/llm-front-office/experiment-contracts.cjs:205](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L205>)
- [validateSchemaDefinition](<response-processor.cjs.md#s-8c18e97b6f76e62b>) — [electron/ai/llm-front-office/experiment-contracts.cjs:206](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L206>)

**Called by (statically resolved):**

- [&lt;anonymous@332:98&gt;.&lt;anonymous@343:19&gt;](<../front-office-engine.test.cjs.md#s-93cc83cc74c3d802>) — [electron/ai/front-office-engine.test.cjs:343](<../../../../../../../electron/ai/front-office-engine.test.cjs#L343>)
- [validateExperimentalRun](<conversation-manager.cjs.md#s-ffc7705100d0fefb>) — [electron/ai/llm-front-office/conversation-manager.cjs:122](<../../../../../../../electron/ai/llm-front-office/conversation-manager.cjs#L122>)
- [defaultConfig](<experiment-contracts.cjs.md#s-34da979e2a21b4c8>) — [electron/ai/llm-front-office/experiment-contracts.cjs:213](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L213>)
- [createLLMClient](<provider-gateway.cjs.md#s-64c8ca8e957a8acc>) — [electron/ai/llm-front-office/provider-gateway.cjs:285](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L285>)
- [FrontOfficeService.saveConfig](<service.cjs.md#s-eefc8f4ae26d619e>) — [electron/ai/llm-front-office/service.cjs:67](<../../../../../../../electron/ai/llm-front-office/service.cjs#L67>)

Unresolved / external call sites: 1.

- require — module-loader; [electron/ai/llm-front-office/experiment-contracts.cjs:206](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L206>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:343](<../../../../../../../electron/ai/front-office-engine.test.cjs#L343>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.

<a id="s-34da979e2a21b4c8"></a>

## defaultConfig

[electron/ai/llm-front-office/experiment-contracts.cjs:212](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L212>) · FunctionDeclaration · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

Return a fresh safe starting configuration, never a mutable shared object.

Purpose evidence: jsdoc.

Exported as: defaultConfig ([electron/ai/llm-front-office/experiment-contracts.cjs:1](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L1>)).

Lexical owner: [electron/ai/llm-front-office/experiment-contracts.cjs](<experiment-contracts.cjs.md#s-be7d3013d8cd6ac8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [validateConfig](<experiment-contracts.cjs.md#s-ba8deea41288e5d6>) — [electron/ai/llm-front-office/experiment-contracts.cjs:213](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L213>)

**Called by (statically resolved):**

- [config](<../front-office-engine.test.cjs.md#s-6ca7b90fa0653f39>) — [electron/ai/front-office-engine.test.cjs:65](<../../../../../../../electron/ai/front-office-engine.test.cjs#L65>)
- [&lt;anonymous@332:98&gt;](<../front-office-engine.test.cjs.md#s-402722bc650a89b7>) — [electron/ai/front-office-engine.test.cjs:345](<../../../../../../../electron/ai/front-office-engine.test.cjs#L345>)
- [&lt;anonymous@332:98&gt;](<../front-office-engine.test.cjs.md#s-402722bc650a89b7>) — [electron/ai/front-office-engine.test.cjs:347](<../../../../../../../electron/ai/front-office-engine.test.cjs#L347>)
- [&lt;anonymous@196:5&gt;](<../front-office-evaluation.test.cjs.md#s-af53a2d3ea01a8d7>) — [electron/ai/front-office-evaluation.test.cjs:206](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L206>)
- [FrontOfficeService.config](<service.cjs.md#s-95e5d1f18e4f39b6>) — [electron/ai/llm-front-office/service.cjs:57](<../../../../../../../electron/ai/llm-front-office/service.cjs#L57>)
- [main](<../../../scripts/front-office-benchmark.cjs.md#s-d442b73ca4bde2b7>) — [scripts/front-office-benchmark.cjs:69](<../../../../../../../scripts/front-office-benchmark.cjs#L69>)

Unresolved / external call sites: 1.

- structuredClone — external-or-dynamic-dispatch; [electron/ai/llm-front-office/experiment-contracts.cjs:213](<../../../../../../../electron/ai/llm-front-office/experiment-contracts.cjs#L213>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:65](<../../../../../../../electron/ai/front-office-engine.test.cjs#L65>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:345](<../../../../../../../electron/ai/front-office-engine.test.cjs#L345>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:347](<../../../../../../../electron/ai/front-office-engine.test.cjs#L347>) — static-call-site; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:206](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L206>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:10](<../../../../../../../electron/ai/front-office-engine.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:16](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L16>) — file-import-only; coverage not established.
