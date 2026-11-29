# electron/ai/llm-front-office/provider-gateway.cjs: symbols

[Atlas](<../../../../../README.md>) / [Retained AI runtime](<../../../../../modules/ai-runtime.md>) / [electron/ai/llm-front-office/provider-gateway.cjs:1](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/ai/llm-front-office/provider-gateway.cjs](<provider-gateway.cjs.md#s-6bf33f0ff7ae3571>) (Module)
- [chunkSchema](<provider-gateway.cjs.md#s-f70e93fc6407054f>) (SchemaBinding)
- [invalid](<provider-gateway.cjs.md#s-9a3eec1bffba0d48>) (ArrowFunction)
- [consumeStream](<provider-gateway.cjs.md#s-de30add77e53bb87>) (FunctionDeclaration)
- [consumeStream.event](<provider-gateway.cjs.md#s-5945c16febc2f181>) (ArrowFunction)
- [consumeStream.&lt;anonymous@177:33&gt;](<provider-gateway.cjs.md#s-064c5b8e83621166>) (ArrowFunction)
- [consumeCompletion](<provider-gateway.cjs.md#s-02f355a58ddd7be1>) (FunctionDeclaration)
- [consumeCompletion.schema](<provider-gateway.cjs.md#s-cff6eab9d06600df>) (SchemaBinding)
- [consumeCompletion.&lt;anonymous@245:23&gt;](<provider-gateway.cjs.md#s-3b22a80fefd448aa>) (ArrowFunction)
- [consumeCompletion.&lt;anonymous@246:20&gt;](<provider-gateway.cjs.md#s-b6f53eef0ef86a22>) (ArrowFunction)
- [createLLMClient](<provider-gateway.cjs.md#s-64c8ca8e957a8acc>) (FunctionDeclaration)
- [createLLMClient.complete](<provider-gateway.cjs.md#s-4c649650046f0f34>) (MethodDeclaration)
- [createLLMClient.complete.&lt;anonymous@335:11&gt;](<provider-gateway.cjs.md#s-175729974b9168cf>) (ArrowFunction)

<a id="s-6bf33f0ff7ae3571"></a>

## electron/ai/llm-front-office/provider-gateway.cjs

[electron/ai/llm-front-office/provider-gateway.cjs:1](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L1>) · Module · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- require — module-loader; [electron/ai/llm-front-office/provider-gateway.cjs:5](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L5>)
- require — module-loader; [electron/ai/llm-front-office/provider-gateway.cjs:11](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L11>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:27](<../../../../../../../electron/ai/front-office-engine.test.cjs#L27>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:13](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-f70e93fc6407054f"></a>

## chunkSchema

[electron/ai/llm-front-office/provider-gateway.cjs:13](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L13>) · SchemaBinding · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/llm-front-office/provider-gateway.cjs](<provider-gateway.cjs.md#s-6bf33f0ff7ae3571>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 45.

- z.object — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:13](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L13>)
- z.string().max(200).optional — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:14](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L14>)
- z.string().max — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:14](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L14>)
- z.string — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:14](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L14>)
- z .array( z.object({ index: z.number().int().optional(), delta: z.object({ content: z.string().nullable().optional(), reasoning: z.string().nullable().optional(), reasoning_content — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:15](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L15>)
- z .array — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:15](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L15>)
- z.object — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:17](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L17>)
- z.number().int().optional — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:18](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L18>)
- 37 additional sites in [symbol-index.json](<../../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:27](<../../../../../../../electron/ai/front-office-engine.test.cjs#L27>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:13](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-9a3eec1bffba0d48"></a>

## invalid

[electron/ai/llm-front-office/provider-gateway.cjs:41](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L41>) · ArrowFunction · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/llm-front-office/provider-gateway.cjs](<provider-gateway.cjs.md#s-6bf33f0ff7ae3571>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: ModelRuntimeError (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ModelRuntimeError.constructor](<../../shared/runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/llm-front-office/provider-gateway.cjs:42](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L42>)

**Called by (statically resolved):**

- [consumeStream](<provider-gateway.cjs.md#s-de30add77e53bb87>) — [electron/ai/llm-front-office/provider-gateway.cjs:56](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L56>)
- [consumeStream.event](<provider-gateway.cjs.md#s-5945c16febc2f181>) — [electron/ai/llm-front-office/provider-gateway.cjs:84](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L84>)
- [consumeStream.event](<provider-gateway.cjs.md#s-5945c16febc2f181>) — [electron/ai/llm-front-office/provider-gateway.cjs:101](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L101>)
- [consumeStream.event](<provider-gateway.cjs.md#s-5945c16febc2f181>) — [electron/ai/llm-front-office/provider-gateway.cjs:104](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L104>)
- [consumeStream](<provider-gateway.cjs.md#s-de30add77e53bb87>) — [electron/ai/llm-front-office/provider-gateway.cjs:133](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L133>)
- [consumeStream](<provider-gateway.cjs.md#s-de30add77e53bb87>) — [electron/ai/llm-front-office/provider-gateway.cjs:151](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L151>)
- [consumeStream](<provider-gateway.cjs.md#s-de30add77e53bb87>) — [electron/ai/llm-front-office/provider-gateway.cjs:175](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L175>)
- [consumeCompletion](<provider-gateway.cjs.md#s-02f355a58ddd7be1>) — [electron/ai/llm-front-office/provider-gateway.cjs:198](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L198>)
- [consumeCompletion](<provider-gateway.cjs.md#s-02f355a58ddd7be1>) — [electron/ai/llm-front-office/provider-gateway.cjs:238](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L238>)
- [consumeCompletion](<provider-gateway.cjs.md#s-02f355a58ddd7be1>) — [electron/ai/llm-front-office/provider-gateway.cjs:279](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L279>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:27](<../../../../../../../electron/ai/front-office-engine.test.cjs#L27>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:13](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-de30add77e53bb87"></a>

## consumeStream

[electron/ai/llm-front-office/provider-gateway.cjs:48](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L48>) · FunctionDeclaration · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

Parse SSE across arbitrary boundaries, comments and trailing usage; callbacks contain cumulative visible text.

Purpose evidence: jsdoc.

Exported as: consumeStream ([electron/ai/llm-front-office/provider-gateway.cjs:1](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L1>)).

Lexical owner: [electron/ai/llm-front-office/provider-gateway.cjs](<provider-gateway.cjs.md#s-6bf33f0ff7ae3571>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| response | any | compiler-inferred | required |
| touch | any | compiler-inferred | required |
| request | any | compiler-inferred | required |
| providerId | any | compiler-inferred | required |
| requestedModel | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invalid](<provider-gateway.cjs.md#s-9a3eec1bffba0d48>) — [electron/ai/llm-front-office/provider-gateway.cjs:56](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L56>)
- [invalid](<provider-gateway.cjs.md#s-9a3eec1bffba0d48>) — [electron/ai/llm-front-office/provider-gateway.cjs:133](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L133>)
- [consumeStream.event](<provider-gateway.cjs.md#s-5945c16febc2f181>) — [electron/ai/llm-front-office/provider-gateway.cjs:141](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L141>)
- [consumeStream.event](<provider-gateway.cjs.md#s-5945c16febc2f181>) — [electron/ai/llm-front-office/provider-gateway.cjs:149](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L149>)
- [invalid](<provider-gateway.cjs.md#s-9a3eec1bffba0d48>) — [electron/ai/llm-front-office/provider-gateway.cjs:151](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L151>)
- [invalid](<provider-gateway.cjs.md#s-9a3eec1bffba0d48>) — [electron/ai/llm-front-office/provider-gateway.cjs:175](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L175>)

**Called by (statically resolved):**

- [&lt;anonymous@700:102&gt;](<../front-office-engine.test.cjs.md#s-71a4508190ff1b7b>) — [electron/ai/front-office-engine.test.cjs:702](<../../../../../../../electron/ai/front-office-engine.test.cjs#L702>)
- [&lt;anonymous@700:102&gt;](<../front-office-engine.test.cjs.md#s-71a4508190ff1b7b>) — [electron/ai/front-office-engine.test.cjs:715](<../../../../../../../electron/ai/front-office-engine.test.cjs#L715>)

Unresolved / external call sites: 30.

- response.headers.get("content-type")?.includes — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:55](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L55>)
- response.headers.get — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:55](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L55>)
- request.onStage — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:57](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L57>)
- request.onDiagnostic — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:58](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L58>)
- performance.now — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:59](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L59>)
- TextDecoder — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:60](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L60>)
- response.body.getReader — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:123](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L123>)
- request.signal?.throwIfAborted — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:126](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L126>)
- 22 additional sites in [symbol-index.json](<../../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:702](<../../../../../../../electron/ai/front-office-engine.test.cjs#L702>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:715](<../../../../../../../electron/ai/front-office-engine.test.cjs#L715>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:27](<../../../../../../../electron/ai/front-office-engine.test.cjs#L27>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:13](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-5945c16febc2f181"></a>

## consumeStream.event

[electron/ai/llm-front-office/provider-gateway.cjs:72](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L72>) · ArrowFunction · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [consumeStream](<provider-gateway.cjs.md#s-de30add77e53bb87>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invalid](<provider-gateway.cjs.md#s-9a3eec1bffba0d48>) — [electron/ai/llm-front-office/provider-gateway.cjs:84](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L84>)
- [ModelRuntimeError.constructor](<../../shared/runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/llm-front-office/provider-gateway.cjs:87](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L87>)
- [parse](<../../shared/validation.cjs.md#s-f29367528a73f24d>) — [electron/ai/llm-front-office/provider-gateway.cjs:91](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L91>)
- [invalid](<provider-gateway.cjs.md#s-9a3eec1bffba0d48>) — [electron/ai/llm-front-office/provider-gateway.cjs:101](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L101>)
- [invalid](<provider-gateway.cjs.md#s-9a3eec1bffba0d48>) — [electron/ai/llm-front-office/provider-gateway.cjs:104](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L104>)

**Called by (statically resolved):**

- [consumeStream](<provider-gateway.cjs.md#s-de30add77e53bb87>) — [electron/ai/llm-front-office/provider-gateway.cjs:141](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L141>)
- [consumeStream](<provider-gateway.cjs.md#s-de30add77e53bb87>) — [electron/ai/llm-front-office/provider-gateway.cjs:149](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L149>)

Unresolved / external call sites: 10.

- data.join — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:74](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L74>)
- JSON.parse — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:82](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L82>)
- request.onDiagnostic — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:96](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L96>)
- request.onStage — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:106](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L106>)
- request.onDiagnostic — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:109](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L109>)
- Math.round — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:114](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L114>)
- performance.now — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:114](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L114>)
- request.onGenerationStarted — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:115](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L115>)
- 2 additional sites in [symbol-index.json](<../../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:27](<../../../../../../../electron/ai/front-office-engine.test.cjs#L27>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:13](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-064c5b8e83621166"></a>

## consumeStream.&lt;anonymous@177:33&gt;

[electron/ai/llm-front-office/provider-gateway.cjs:177](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L177>) · ArrowFunction · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [consumeStream](<provider-gateway.cjs.md#s-de30add77e53bb87>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:27](<../../../../../../../electron/ai/front-office-engine.test.cjs#L27>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:13](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-02f355a58ddd7be1"></a>

## consumeCompletion

[electron/ai/llm-front-office/provider-gateway.cjs:184](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L184>) · FunctionDeclaration · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

Consume a bounded JSON completion when streaming is disabled. No artificial content callback/TTFT is generated; the final conversation renders the result.

Purpose evidence: jsdoc.

Exported as: consumeCompletion ([electron/ai/llm-front-office/provider-gateway.cjs:1](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L1>)).

Lexical owner: [electron/ai/llm-front-office/provider-gateway.cjs](<provider-gateway.cjs.md#s-6bf33f0ff7ae3571>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| response | any | compiler-inferred | required |
| touch | any | compiler-inferred | required |
| request | any | compiler-inferred | required |
| providerId | any | compiler-inferred | required |
| requestedModel | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invalid](<provider-gateway.cjs.md#s-9a3eec1bffba0d48>) — [electron/ai/llm-front-office/provider-gateway.cjs:198](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L198>)
- [parse](<../../shared/validation.cjs.md#s-f29367528a73f24d>) — [electron/ai/llm-front-office/provider-gateway.cjs:230](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L230>)
- [invalid](<provider-gateway.cjs.md#s-9a3eec1bffba0d48>) — [electron/ai/llm-front-office/provider-gateway.cjs:238](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L238>)
- [invalid](<provider-gateway.cjs.md#s-9a3eec1bffba0d48>) — [electron/ai/llm-front-office/provider-gateway.cjs:279](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L279>)

**Called by (statically resolved):**

- [&lt;anonymous@128:98&gt;](<../front-office-engine.test.cjs.md#s-c8ff23519b069130>) — [electron/ai/front-office-engine.test.cjs:137](<../../../../../../../electron/ai/front-office-engine.test.cjs#L137>)
- [&lt;anonymous@128:98&gt;](<../front-office-engine.test.cjs.md#s-c8ff23519b069130>) — [electron/ai/front-office-engine.test.cjs:164](<../../../../../../../electron/ai/front-office-engine.test.cjs#L164>)

Unresolved / external call sites: 16.

- performance.now — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:191](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L191>)
- TextDecoder — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:194](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L194>)
- touch — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:199](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L199>)
- decoder.decode — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:200](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L200>)
- decoder.decode — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:202](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L202>)
- JSON.parse — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:230](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L230>)
- request.onDiagnostic — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:235](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L235>)
- Array.isArray — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:243](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L243>)
- 8 additional sites in [symbol-index.json](<../../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:137](<../../../../../../../electron/ai/front-office-engine.test.cjs#L137>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:164](<../../../../../../../electron/ai/front-office-engine.test.cjs#L164>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:27](<../../../../../../../electron/ai/front-office-engine.test.cjs#L27>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:13](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-cff6eab9d06600df"></a>

## consumeCompletion.schema

[electron/ai/llm-front-office/provider-gateway.cjs:203](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L203>) · SchemaBinding · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [consumeCompletion](<provider-gateway.cjs.md#s-02f355a58ddd7be1>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<../../../../../contracts/contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 32.

- z.object — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:203](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L203>)
- z.string().max(200).optional — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:204](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L204>)
- z.string().max — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:204](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L204>)
- z.string — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:204](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L204>)
- z .array( z.object({ message: z.object({ content: z .union(&#91; z.string(), z.array( z.object({ type: z.string(), text: z.string().optional() }), ), &#93;) .nullable() .optional(), refusa — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:205](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L205>)
- z .array( z.object({ message: z.object({ content: z .union(&#91; z.string(), z.array( z.object({ type: z.string(), text: z.string().optional() }), ), &#93;) .nullable() .optional(), refusa — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:205](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L205>)
- z .array — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:205](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L205>)
- z.object — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:207](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L207>)
- 24 additional sites in [symbol-index.json](<../../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:27](<../../../../../../../electron/ai/front-office-engine.test.cjs#L27>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:13](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-3b22a80fefd448aa"></a>

## consumeCompletion.&lt;anonymous@245:23&gt;

[electron/ai/llm-front-office/provider-gateway.cjs:245](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L245>) · ArrowFunction · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [consumeCompletion](<provider-gateway.cjs.md#s-02f355a58ddd7be1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| p | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:27](<../../../../../../../electron/ai/front-office-engine.test.cjs#L27>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:13](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-b6f53eef0ef86a22"></a>

## consumeCompletion.&lt;anonymous@246:20&gt;

[electron/ai/llm-front-office/provider-gateway.cjs:246](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L246>) · ArrowFunction · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [consumeCompletion](<provider-gateway.cjs.md#s-02f355a58ddd7be1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| p | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:27](<../../../../../../../electron/ai/front-office-engine.test.cjs#L27>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:13](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-64c8ca8e957a8acc"></a>

## createLLMClient

[electron/ai/llm-front-office/provider-gateway.cjs:284](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L284>) · FunctionDeclaration · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

Create an LLMClient for the explicitly permitted endpoint; provider keys stay in the main process.

Purpose evidence: jsdoc.

Exported as: createLLMClient ([electron/ai/llm-front-office/provider-gateway.cjs:1](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L1>)).

Lexical owner: [electron/ai/llm-front-office/provider-gateway.cjs](<provider-gateway.cjs.md#s-6bf33f0ff7ae3571>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| { model, config, registry } | { model: any; config: any; registry: any; } | compiler-inferred | required |

Returns: { complete(request: any): unknown; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [validateConfig](<experiment-contracts.cjs.md#s-ba8deea41288e5d6>) — [electron/ai/llm-front-office/provider-gateway.cjs:285](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L285>)

**Called by (statically resolved):**

- [&lt;anonymous@88:97&gt;](<../front-office-engine.test.cjs.md#s-329c9d4402c7b094>) — [electron/ai/front-office-engine.test.cjs:95](<../../../../../../../electron/ai/front-office-engine.test.cjs#L95>)
- [&lt;anonymous@128:98&gt;](<../front-office-engine.test.cjs.md#s-c8ff23519b069130>) — [electron/ai/front-office-engine.test.cjs:178](<../../../../../../../electron/ai/front-office-engine.test.cjs#L178>)
- [&lt;anonymous@205:84&gt;](<../front-office-engine.test.cjs.md#s-6c9756f354f6eb43>) — [electron/ai/front-office-engine.test.cjs:226](<../../../../../../../electron/ai/front-office-engine.test.cjs#L226>)
- [&lt;anonymous@726:106&gt;](<../front-office-engine.test.cjs.md#s-9a029514b6821b45>) — [electron/ai/front-office-engine.test.cjs:729](<../../../../../../../electron/ai/front-office-engine.test.cjs#L729>)
- [&lt;anonymous@196:5&gt;](<../front-office-evaluation.test.cjs.md#s-af53a2d3ea01a8d7>) — [electron/ai/front-office-evaluation.test.cjs:212](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L212>)
- [main.runClient.&lt;anonymous@185:9&gt;](<../../../scripts/front-office-benchmark.cjs.md#s-bdd595f3f7cf407c>) — [scripts/front-office-benchmark.cjs:198](<../../../../../../../scripts/front-office-benchmark.cjs#L198>)

Unresolved / external call sites: 1.

- registry.providerFor — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:286](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L286>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:95](<../../../../../../../electron/ai/front-office-engine.test.cjs#L95>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:178](<../../../../../../../electron/ai/front-office-engine.test.cjs#L178>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:226](<../../../../../../../electron/ai/front-office-engine.test.cjs#L226>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:729](<../../../../../../../electron/ai/front-office-engine.test.cjs#L729>) — static-call-site; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:212](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L212>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:27](<../../../../../../../electron/ai/front-office-engine.test.cjs#L27>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:13](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-4c649650046f0f34"></a>

## createLLMClient.complete

[electron/ai/llm-front-office/provider-gateway.cjs:289](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L289>) · MethodDeclaration · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

Perform exactly one inference call with identical A/B messages and generation options.

Purpose evidence: jsdoc.

Lexical owner: [createLLMClient](<provider-gateway.cjs.md#s-64c8ca8e957a8acc>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| request | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@88:97&gt;](<../front-office-engine.test.cjs.md#s-329c9d4402c7b094>) — [electron/ai/front-office-engine.test.cjs:108](<../../../../../../../electron/ai/front-office-engine.test.cjs#L108>)
- [&lt;anonymous@128:98&gt;](<../front-office-engine.test.cjs.md#s-c8ff23519b069130>) — [electron/ai/front-office-engine.test.cjs:199](<../../../../../../../electron/ai/front-office-engine.test.cjs#L199>)
- [&lt;anonymous@205:84&gt;](<../front-office-engine.test.cjs.md#s-6c9756f354f6eb43>) — [electron/ai/front-office-engine.test.cjs:234](<../../../../../../../electron/ai/front-office-engine.test.cjs#L234>)
- [&lt;anonymous@726:106&gt;](<../front-office-engine.test.cjs.md#s-9a029514b6821b45>) — [electron/ai/front-office-engine.test.cjs:742](<../../../../../../../electron/ai/front-office-engine.test.cjs#L742>)
- [&lt;anonymous@196:5&gt;](<../front-office-evaluation.test.cjs.md#s-af53a2d3ea01a8d7>) — [electron/ai/front-office-evaluation.test.cjs:212](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L212>)
- [main.runClient.&lt;anonymous@185:9&gt;](<../../../scripts/front-office-benchmark.cjs.md#s-bdd595f3f7cf407c>) — [scripts/front-office-benchmark.cjs:198](<../../../../../../../scripts/front-office-benchmark.cjs#L198>)

Unresolved / external call sites: 12.

- model.supportedParameters?.includes — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:294](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L294>)
- model.supportedParameters.includes — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:295](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L295>)
- adapter.generationParameters — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:304](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L304>)
- request.onStage — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:320](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L320>)
- request.onDiagnostic — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:321](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L321>)
- request.onDiagnostic — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:322](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L322>)
- adapter.request — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:332](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L332>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:334](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L334>)
- 4 additional sites in [symbol-index.json](<../../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:108](<../../../../../../../electron/ai/front-office-engine.test.cjs#L108>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:199](<../../../../../../../electron/ai/front-office-engine.test.cjs#L199>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:234](<../../../../../../../electron/ai/front-office-engine.test.cjs#L234>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:742](<../../../../../../../electron/ai/front-office-engine.test.cjs#L742>) — static-call-site; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:212](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L212>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:27](<../../../../../../../electron/ai/front-office-engine.test.cjs#L27>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:13](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-175729974b9168cf"></a>

## createLLMClient.complete.&lt;anonymous@335:11&gt;

[electron/ai/llm-front-office/provider-gateway.cjs:335](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L335>) · ArrowFunction · production · [Retained AI runtime](<../../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [createLLMClient.complete](<provider-gateway.cjs.md#s-4c649650046f0f34>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| response | any | compiler-inferred | required |
| touch | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- request.onStage — external-or-dynamic-dispatch; [electron/ai/llm-front-office/provider-gateway.cjs:337](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L337>)
- (g.streaming ? consumeStream : consumeCompletion) — signature-only-candidate; [electron/ai/llm-front-office/provider-gateway.cjs:340](<../../../../../../../electron/ai/llm-front-office/provider-gateway.cjs#L340>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:27](<../../../../../../../electron/ai/front-office-engine.test.cjs#L27>) — file-import-only; coverage not established.
- [electron/ai/front-office-evaluation.test.cjs:13](<../../../../../../../electron/ai/front-office-evaluation.test.cjs#L13>) — file-import-only; coverage not established.
