# scripts/front-office-benchmark.cjs: symbols

[Atlas](<../../../README.md>) / [Development and acceptance tooling](<../../../modules/tooling.md>) / [scripts/front-office-benchmark.cjs:1](<../../../../../scripts/front-office-benchmark.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/front-office-benchmark.cjs](<front-office-benchmark.cjs.md#s-cb7d0e408f922ddd>) (Module)
- [main](<front-office-benchmark.cjs.md#s-d442b73ca4bde2b7>) (FunctionDeclaration)
- [main.&lt;anonymous@83:29&gt;](<front-office-benchmark.cjs.md#s-8d68de013b26fb4b>) (ArrowFunction)
- [main.get](<front-office-benchmark.cjs.md#s-4e0d9fea5a32f5b6>) (ArrowFunction)
- [main.status](<front-office-benchmark.cjs.md#s-46ba6c8b55a107e2>) (ArrowFunction)
- [main.providerFor](<front-office-benchmark.cjs.md#s-75e18a57e2e58217>) (ArrowFunction)
- [main.&lt;anonymous@146:48&gt;](<front-office-benchmark.cjs.md#s-09708e749c714888>) (ArrowFunction)
- [main.&lt;anonymous@152:50&gt;](<front-office-benchmark.cjs.md#s-d5c8421b786eb588>) (ArrowFunction)
- [main.runClient](<front-office-benchmark.cjs.md#s-a5c12ff21e5791d6>) (ArrowFunction)
- [main.runClient.&lt;anonymous@185:9&gt;](<front-office-benchmark.cjs.md#s-bdd595f3f7cf407c>) (ArrowFunction)
- [&lt;anonymous@273:14&gt;](<front-office-benchmark.cjs.md#s-61e1985a5a69374f>) (ArrowFunction)

<a id="s-cb7d0e408f922ddd"></a>

## scripts/front-office-benchmark.cjs

[scripts/front-office-benchmark.cjs:1](<../../../../../scripts/front-office-benchmark.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [main](<front-office-benchmark.cjs.md#s-d442b73ca4bde2b7>) — [scripts/front-office-benchmark.cjs:273](<../../../../../scripts/front-office-benchmark.cjs#L273>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 15.

- require — module-loader; [scripts/front-office-benchmark.cjs:3](<../../../../../scripts/front-office-benchmark.cjs#L3>)
- require — module-loader; [scripts/front-office-benchmark.cjs:4](<../../../../../scripts/front-office-benchmark.cjs#L4>)
- require — module-loader; [scripts/front-office-benchmark.cjs:5](<../../../../../scripts/front-office-benchmark.cjs#L5>)
- require — module-loader; [scripts/front-office-benchmark.cjs:8](<../../../../../scripts/front-office-benchmark.cjs#L8>)
- require — module-loader; [scripts/front-office-benchmark.cjs:14](<../../../../../scripts/front-office-benchmark.cjs#L14>)
- require — module-loader; [scripts/front-office-benchmark.cjs:17](<../../../../../scripts/front-office-benchmark.cjs#L17>)
- require — module-loader; [scripts/front-office-benchmark.cjs:18](<../../../../../scripts/front-office-benchmark.cjs#L18>)
- require — module-loader; [scripts/front-office-benchmark.cjs:21](<../../../../../scripts/front-office-benchmark.cjs#L21>)
- 7 additional sites in [symbol-index.json](<../../symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d442b73ca4bde2b7"></a>

## main

[scripts/front-office-benchmark.cjs:38](<../../../../../scripts/front-office-benchmark.cjs#L38>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/front-office-benchmark.cjs](<front-office-benchmark.cjs.md#s-cb7d0e408f922ddd>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [fixtures](<../electron/ai/llm-front-office/evaluation/fixtures.cjs.md#s-1b8d1b2eca1f494c>) — [scripts/front-office-benchmark.cjs:64](<../../../../../scripts/front-office-benchmark.cjs#L64>)
- [defaultConfig](<../electron/ai/llm-front-office/experiment-contracts.cjs.md#s-34da979e2a21b4c8>) — [scripts/front-office-benchmark.cjs:69](<../../../../../scripts/front-office-benchmark.cjs#L69>)
- [OpenRouterProvider.constructor](<../electron/ai/providers/openrouter-provider.cjs.md#s-e3644ae28bea5ca5>) — [scripts/front-office-benchmark.cjs:137](<../../../../../scripts/front-office-benchmark.cjs#L137>)
- [NvidiaProvider](<../electron/ai/providers/nvidia-provider.cjs.md#s-72fe974a679af8ae>) — [scripts/front-office-benchmark.cjs:138](<../../../../../scripts/front-office-benchmark.cjs#L138>)
- [CapabilityRegistry.constructor](<../electron/ai/llm-front-office/model-registry.cjs.md#s-05871f7acb9f7959>) — [scripts/front-office-benchmark.cjs:143](<../../../../../scripts/front-office-benchmark.cjs#L143>)
- [CapabilityRegistry.refresh](<../electron/ai/llm-front-office/model-registry.cjs.md#s-b5ae09b9bc2eb626>) — [scripts/front-office-benchmark.cjs:144](<../../../../../scripts/front-office-benchmark.cjs#L144>)
- [CapabilityRegistry.state](<../electron/ai/llm-front-office/model-registry.cjs.md#s-d044d93a77290e89>) — [scripts/front-office-benchmark.cjs:145](<../../../../../scripts/front-office-benchmark.cjs#L145>)
- [buildRequirements](<../electron/ai/llm-front-office/request-intake.cjs.md#s-f61e93055c3b336b>) — [scripts/front-office-benchmark.cjs:164](<../../../../../scripts/front-office-benchmark.cjs#L164>)
- [checkBudget](<../electron/ai/llm-front-office/token-budget.cjs.md#s-552498140f3343ca>) — [scripts/front-office-benchmark.cjs:170](<../../../../../scripts/front-office-benchmark.cjs#L170>)
- [main.runClient](<front-office-benchmark.cjs.md#s-a5c12ff21e5791d6>) — [scripts/front-office-benchmark.cjs:220](<../../../../../scripts/front-office-benchmark.cjs#L220>)
- [main.runClient](<front-office-benchmark.cjs.md#s-a5c12ff21e5791d6>) — [scripts/front-office-benchmark.cjs:221](<../../../../../scripts/front-office-benchmark.cjs#L221>)
- [runEvaluation](<../electron/ai/llm-front-office/evaluation/harness.cjs.md#s-271b18962c102baf>) — [scripts/front-office-benchmark.cjs:232](<../../../../../scripts/front-office-benchmark.cjs#L232>)
- [reportCsv](<../electron/ai/llm-front-office/evaluation/harness.cjs.md#s-4a743233e7dd1253>) — [scripts/front-office-benchmark.cjs:246](<../../../../../scripts/front-office-benchmark.cjs#L246>)
- [evidenceRecords](<../electron/ai/llm-front-office/evaluation/harness.cjs.md#s-9a6d0ca40646da2e>) — [scripts/front-office-benchmark.cjs:249](<../../../../../scripts/front-office-benchmark.cjs#L249>)
- [reportMarkdown](<../electron/ai/llm-front-office/evaluation/harness.cjs.md#s-51ad21cd7957a35d>) — [scripts/front-office-benchmark.cjs:251](<../../../../../scripts/front-office-benchmark.cjs#L251>)

**Called by (statically resolved):**

- [scripts/front-office-benchmark.cjs](<front-office-benchmark.cjs.md#s-cb7d0e408f922ddd>) — [scripts/front-office-benchmark.cjs:273](<../../../../../scripts/front-office-benchmark.cjs#L273>)

Unresolved / external call sites: 40.

- process.argv.slice — external-or-dynamic-dispatch; [scripts/front-office-benchmark.cjs:39](<../../../../../scripts/front-office-benchmark.cjs#L39>)
- args.includes — external-or-dynamic-dispatch; [scripts/front-office-benchmark.cjs:40](<../../../../../scripts/front-office-benchmark.cjs#L40>)
- args.includes — external-or-dynamic-dispatch; [scripts/front-office-benchmark.cjs:41](<../../../../../scripts/front-office-benchmark.cjs#L41>)
- Error — external-or-dynamic-dispatch; [scripts/front-office-benchmark.cjs:42](<../../../../../scripts/front-office-benchmark.cjs#L42>)
- &#91;"--live", "--mock"&#93;.includes — external-or-dynamic-dispatch; [scripts/front-office-benchmark.cjs:45](<../../../../../scripts/front-office-benchmark.cjs#L45>)
- &#91; "--output", "--provider", "--model", "--models", "--repetitions", "--max-calls", "--max-output", "--context", "--max-usd", &#93;.includes — external-or-dynamic-dispatch; [scripts/front-office-benchmark.cjs:47](<../../../../../scripts/front-office-benchmark.cjs#L47>)
- Error — external-or-dynamic-dispatch; [scripts/front-office-benchmark.cjs:61](<../../../../../scripts/front-office-benchmark.cjs#L61>)
- Number — external-or-dynamic-dispatch; [scripts/front-office-benchmark.cjs:65](<../../../../../scripts/front-office-benchmark.cjs#L65>)
- 32 additional sites in [symbol-index.json](<../../symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8d68de013b26fb4b"></a>

## main.&lt;anonymous@83:29&gt;

[scripts/front-office-benchmark.cjs:83](<../../../../../scripts/front-office-benchmark.cjs#L83>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<front-office-benchmark.cjs.md#s-d442b73ca4bde2b7>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| { turn, onContent } | { turn: any; onContent: any; } | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- onContent — external-or-dynamic-dispatch; [scripts/front-office-benchmark.cjs:85](<../../../../../scripts/front-office-benchmark.cjs#L85>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-4e0d9fea5a32f5b6"></a>

## main.get

[scripts/front-office-benchmark.cjs:120](<../../../../../scripts/front-office-benchmark.cjs#L120>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<front-office-benchmark.cjs.md#s-d442b73ca4bde2b7>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ModelRuntimeError.constructor](<../electron/shared/runtime-errors.cjs.md#s-66422d0cde496ce3>) — [scripts/front-office-benchmark.cjs:123](<../../../../../scripts/front-office-benchmark.cjs#L123>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-46ba6c8b55a107e2"></a>

## main.status

[scripts/front-office-benchmark.cjs:129](<../../../../../scripts/front-office-benchmark.cjs#L129>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<front-office-benchmark.cjs.md#s-d442b73ca4bde2b7>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- Boolean — external-or-dynamic-dispatch; [scripts/front-office-benchmark.cjs:130](<../../../../../scripts/front-office-benchmark.cjs#L130>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-75e18a57e2e58217"></a>

## main.providerFor

[scripts/front-office-benchmark.cjs:139](<../../../../../scripts/front-office-benchmark.cjs#L139>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<front-office-benchmark.cjs.md#s-d442b73ca4bde2b7>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: NvidiaProvider &#124; OpenRouterProvider (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-09708e749c714888"></a>

## main.&lt;anonymous@146:48&gt;

[scripts/front-office-benchmark.cjs:146](<../../../../../scripts/front-office-benchmark.cjs#L146>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<front-office-benchmark.cjs.md#s-d442b73ca4bde2b7>).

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

No direct static call/import association found; coverage unknown.

<a id="s-d5c8421b786eb588"></a>

## main.&lt;anonymous@152:50&gt;

[scripts/front-office-benchmark.cjs:152](<../../../../../scripts/front-office-benchmark.cjs#L152>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<front-office-benchmark.cjs.md#s-d442b73ca4bde2b7>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| p | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- allowed.includes — external-or-dynamic-dispatch; [scripts/front-office-benchmark.cjs:153](<../../../../../scripts/front-office-benchmark.cjs#L153>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a5c12ff21e5791d6"></a>

## main.runClient

[scripts/front-office-benchmark.cjs:184](<../../../../../scripts/front-office-benchmark.cjs#L184>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<front-office-benchmark.cjs.md#s-d442b73ca4bde2b7>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| transport | any | compiler-inferred | required |
| auto | boolean | compiler-inferred | optional, default present |

Returns: ({ messages, fixture, onContent }: { messages: any; fixture: any; onContent: any; }) =&gt; unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [main](<front-office-benchmark.cjs.md#s-d442b73ca4bde2b7>) — [scripts/front-office-benchmark.cjs:220](<../../../../../scripts/front-office-benchmark.cjs#L220>)
- [main](<front-office-benchmark.cjs.md#s-d442b73ca4bde2b7>) — [scripts/front-office-benchmark.cjs:221](<../../../../../scripts/front-office-benchmark.cjs#L221>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-bdd595f3f7cf407c"></a>

## main.runClient.&lt;anonymous@185:9&gt;

[scripts/front-office-benchmark.cjs:185](<../../../../../scripts/front-office-benchmark.cjs#L185>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main.runClient](<front-office-benchmark.cjs.md#s-a5c12ff21e5791d6>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| { messages, fixture, onContent } | { messages: any; fixture: any; onContent: any; } | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [buildRequirements](<../electron/ai/llm-front-office/request-intake.cjs.md#s-f61e93055c3b336b>) — [scripts/front-office-benchmark.cjs:189](<../../../../../scripts/front-office-benchmark.cjs#L189>)
- [routeModels](<../electron/ai/llm-front-office/model-router.cjs.md#s-221cf971a662b0c2>) — [scripts/front-office-benchmark.cjs:196](<../../../../../scripts/front-office-benchmark.cjs#L196>)
- [createLLMClient.complete](<../electron/ai/llm-front-office/provider-gateway.cjs.md#s-4c649650046f0f34>) — [scripts/front-office-benchmark.cjs:198](<../../../../../scripts/front-office-benchmark.cjs#L198>)
- [createLLMClient](<../electron/ai/llm-front-office/provider-gateway.cjs.md#s-64c8ca8e957a8acc>) — [scripts/front-office-benchmark.cjs:198](<../../../../../scripts/front-office-benchmark.cjs#L198>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- structuredClone — external-or-dynamic-dispatch; [scripts/front-office-benchmark.cjs:186](<../../../../../scripts/front-office-benchmark.cjs#L186>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-61e1985a5a69374f"></a>

## &lt;anonymous@273:14&gt;

[scripts/front-office-benchmark.cjs:273](<../../../../../scripts/front-office-benchmark.cjs#L273>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/front-office-benchmark.cjs](<front-office-benchmark.cjs.md#s-cb7d0e408f922ddd>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| error | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- console.error — external-or-dynamic-dispatch; [scripts/front-office-benchmark.cjs:274](<../../../../../scripts/front-office-benchmark.cjs#L274>)
- &#91; "Choose exactly --mock or --live.", "Invalid benchmark options.", "Live mode requires --provider openrouter&#124;nvidia, --model and --max-calls.", &#93;.includes — external-or-dynamic-dispatch; [scripts/front-office-benchmark.cjs:276](<../../../../../scripts/front-office-benchmark.cjs#L276>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
