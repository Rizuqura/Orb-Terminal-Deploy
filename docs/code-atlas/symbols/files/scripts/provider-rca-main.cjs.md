# scripts/provider-rca-main.cjs: symbols

[Atlas](<../../../README.md>) / [Development and acceptance tooling](<../../../modules/tooling.md>) / [scripts/provider-rca-main.cjs:1](<../../../../../scripts/provider-rca-main.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/provider-rca-main.cjs](<provider-rca-main.cjs.md#s-b21a107abae20886>) (Module)
- [&lt;anonymous@64:18&gt;](<provider-rca-main.cjs.md#s-3d1e6f63bfe56d62>) (ArrowFunction)
- [&lt;anonymous@64:18&gt;.&lt;anonymous@65:21&gt;](<provider-rca-main.cjs.md#s-3cf472a2b4cfca6b>) (ArrowFunction)
- [stage](<provider-rca-main.cjs.md#s-91f9c76f0fb7c247>) (ArrowFunction)
- [safeText](<provider-rca-main.cjs.md#s-4a270d072631acbb>) (ArrowFunction)
- [discover](<provider-rca-main.cjs.md#s-3166c7d528e2e375>) (MethodDeclaration)
- [discover.&lt;anonymous@135:19&gt;](<provider-rca-main.cjs.md#s-dce9c8f9ac203ea5>) (ArrowFunction)
- [discover.&lt;anonymous@136:16&gt;](<provider-rca-main.cjs.md#s-3339bd60b506bb0b>) (ArrowFunction)
- [discover.&lt;anonymous@153:19&gt;](<provider-rca-main.cjs.md#s-828ea32d6b344587>) (ArrowFunction)
- [discover.&lt;anonymous@153:19&gt;.&lt;anonymous@153:41&gt;](<provider-rca-main.cjs.md#s-af9654a6c1e40bf1>) (ArrowFunction)
- [discover.&lt;anonymous@154:23&gt;](<provider-rca-main.cjs.md#s-3125db8815495636>) (ArrowFunction)
- [discover.&lt;anonymous@158:23&gt;](<provider-rca-main.cjs.md#s-d25a3d7fccf2615a>) (ArrowFunction)
- [discover.&lt;anonymous@161:25&gt;](<provider-rca-main.cjs.md#s-350ecc399071611e>) (ArrowFunction)
- [direct](<provider-rca-main.cjs.md#s-9ddf54828d5f0b82>) (MethodDeclaration)
- [direct.&lt;anonymous@216:9&gt;](<provider-rca-main.cjs.md#s-d68d110fca4fb98c>) (ArrowFunction)
- [direct.&lt;anonymous@216:9&gt;.&lt;anonymous@229:29&gt;](<provider-rca-main.cjs.md#s-d5e6b2752fe81bab>) (ArrowFunction)
- [direct.&lt;anonymous@216:9&gt;.&lt;anonymous@230:26&gt;](<provider-rca-main.cjs.md#s-c13ca0514ed21278>) (ArrowFunction)
- [&lt;anonymous@280:34&gt;](<provider-rca-main.cjs.md#s-d77b9ae3a4216917>) (ArrowFunction)

<a id="s-b21a107abae20886"></a>

## scripts/provider-rca-main.cjs

[scripts/provider-rca-main.cjs:1](<../../../../../scripts/provider-rca-main.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [selectUserDataPath](<../electron/user-data-path.cjs.md#s-9b29881ed0ce8238>) — [scripts/provider-rca-main.cjs:19](<../../../../../scripts/provider-rca-main.cjs#L19>)
- [CredentialStore.constructor](<../electron/ai/credential-store.cjs.md#s-c3ec2387b1e982dc>) — [scripts/provider-rca-main.cjs:50](<../../../../../scripts/provider-rca-main.cjs#L50>)
- [OpenRouterProvider.constructor](<../electron/ai/providers/openrouter-provider.cjs.md#s-e3644ae28bea5ca5>) — [scripts/provider-rca-main.cjs:52](<../../../../../scripts/provider-rca-main.cjs#L52>)
- [NvidiaProvider](<../electron/ai/providers/nvidia-provider.cjs.md#s-72fe974a679af8ae>) — [scripts/provider-rca-main.cjs:53](<../../../../../scripts/provider-rca-main.cjs#L53>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 36.

- require — module-loader; [scripts/provider-rca-main.cjs:5](<../../../../../scripts/provider-rca-main.cjs#L5>)
- require — module-loader; [scripts/provider-rca-main.cjs:6](<../../../../../scripts/provider-rca-main.cjs#L6>)
- require — module-loader; [scripts/provider-rca-main.cjs:7](<../../../../../scripts/provider-rca-main.cjs#L7>)
- require — module-loader; [scripts/provider-rca-main.cjs:8](<../../../../../scripts/provider-rca-main.cjs#L8>)
- require — module-loader; [scripts/provider-rca-main.cjs:9](<../../../../../scripts/provider-rca-main.cjs#L9>)
- require — module-loader; [scripts/provider-rca-main.cjs:12](<../../../../../scripts/provider-rca-main.cjs#L12>)
- require — module-loader; [scripts/provider-rca-main.cjs:15](<../../../../../scripts/provider-rca-main.cjs#L15>)
- require — module-loader; [scripts/provider-rca-main.cjs:16](<../../../../../scripts/provider-rca-main.cjs#L16>)
- 28 additional sites in [symbol-index.json](<../../symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3d1e6f63bfe56d62"></a>

## &lt;anonymous@64:18&gt;

[scripts/provider-rca-main.cjs:64](<../../../../../scripts/provider-rca-main.cjs#L64>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/provider-rca-main.cjs](<provider-rca-main.cjs.md#s-b21a107abae20886>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| channel | any | compiler-inferred | required |
| handler | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- register — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:65](<../../../../../scripts/provider-rca-main.cjs#L65>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3cf472a2b4cfca6b"></a>

## &lt;anonymous@64:18&gt;.&lt;anonymous@65:21&gt;

[scripts/provider-rca-main.cjs:65](<../../../../../scripts/provider-rca-main.cjs#L65>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@64:18&gt;](<provider-rca-main.cjs.md#s-3d1e6f63bfe56d62>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- handler — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:66](<../../../../../scripts/provider-rca-main.cjs#L66>)
- &#91;"nvidia", "gemini", "openrouter"&#93;.includes — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:69](<../../../../../scripts/provider-rca-main.cjs#L69>)
- /^&#91;~A-Za-z0-9._:/-&#93;{1,200}$/.test — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:74](<../../../../../scripts/provider-rca-main.cjs#L74>)
- handler — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:79](<../../../../../scripts/provider-rca-main.cjs#L79>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-91f9c76f0fb7c247"></a>

## stage

[scripts/provider-rca-main.cjs:91](<../../../../../scripts/provider-rca-main.cjs#L91>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/provider-rca-main.cjs](<provider-rca-main.cjs.md#s-b21a107abae20886>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| requestId | any | compiler-inferred | required |
| name | any | compiler-inferred | required |
| status | any | compiler-inferred | required |
| started | any | compiler-inferred | required |
| metadata | {} | compiler-inferred | optional, default present |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [direct](<provider-rca-main.cjs.md#s-9ddf54828d5f0b82>) — [scripts/provider-rca-main.cjs:190](<../../../../../scripts/provider-rca-main.cjs#L190>)
- [direct](<provider-rca-main.cjs.md#s-9ddf54828d5f0b82>) — [scripts/provider-rca-main.cjs:194](<../../../../../scripts/provider-rca-main.cjs#L194>)
- [direct](<provider-rca-main.cjs.md#s-9ddf54828d5f0b82>) — [scripts/provider-rca-main.cjs:195](<../../../../../scripts/provider-rca-main.cjs#L195>)
- [direct](<provider-rca-main.cjs.md#s-9ddf54828d5f0b82>) — [scripts/provider-rca-main.cjs:196](<../../../../../scripts/provider-rca-main.cjs#L196>)
- [direct](<provider-rca-main.cjs.md#s-9ddf54828d5f0b82>) — [scripts/provider-rca-main.cjs:200](<../../../../../scripts/provider-rca-main.cjs#L200>)
- [direct.&lt;anonymous@216:9&gt;](<provider-rca-main.cjs.md#s-d68d110fca4fb98c>) — [scripts/provider-rca-main.cjs:218](<../../../../../scripts/provider-rca-main.cjs#L218>)
- [direct.&lt;anonymous@216:9&gt;](<provider-rca-main.cjs.md#s-d68d110fca4fb98c>) — [scripts/provider-rca-main.cjs:246](<../../../../../scripts/provider-rca-main.cjs#L246>)
- [direct.&lt;anonymous@216:9&gt;](<provider-rca-main.cjs.md#s-d68d110fca4fb98c>) — [scripts/provider-rca-main.cjs:249](<../../../../../scripts/provider-rca-main.cjs#L249>)
- [direct.&lt;anonymous@216:9&gt;](<provider-rca-main.cjs.md#s-d68d110fca4fb98c>) — [scripts/provider-rca-main.cjs:256](<../../../../../scripts/provider-rca-main.cjs#L256>)
- [direct.&lt;anonymous@216:9&gt;](<provider-rca-main.cjs.md#s-d68d110fca4fb98c>) — [scripts/provider-rca-main.cjs:257](<../../../../../scripts/provider-rca-main.cjs#L257>)
- [direct](<provider-rca-main.cjs.md#s-9ddf54828d5f0b82>) — [scripts/provider-rca-main.cjs:269](<../../../../../scripts/provider-rca-main.cjs#L269>)
- [direct](<provider-rca-main.cjs.md#s-9ddf54828d5f0b82>) — [scripts/provider-rca-main.cjs:275](<../../../../../scripts/provider-rca-main.cjs#L275>)

Unresolved / external call sites: 5.

- report.stages.push — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:92](<../../../../../scripts/provider-rca-main.cjs#L92>)
- new Date().toISOString — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:93](<../../../../../scripts/provider-rca-main.cjs#L93>)
- Date — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:93](<../../../../../scripts/provider-rca-main.cjs#L93>)
- Math.round — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:96](<../../../../../scripts/provider-rca-main.cjs#L96>)
- performance.now — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:96](<../../../../../scripts/provider-rca-main.cjs#L96>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-4a270d072631acbb"></a>

## safeText

[scripts/provider-rca-main.cjs:100](<../../../../../scripts/provider-rca-main.cjs#L100>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/provider-rca-main.cjs](<provider-rca-main.cjs.md#s-b21a107abae20886>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| text | any | compiler-inferred | required |

Returns: "" &#124; "ORBISTRY_OK" &#124; "ORBITAL" &#124; "&#91;nonempty diagnostic text&#93;" (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [direct.&lt;anonymous@216:9&gt;](<provider-rca-main.cjs.md#s-d68d110fca4fb98c>) — [scripts/provider-rca-main.cjs:234](<../../../../../scripts/provider-rca-main.cjs#L234>)

Unresolved / external call sites: 2.

- text.trim — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:101](<../../../../../scripts/provider-rca-main.cjs#L101>)
- text.trim — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:103](<../../../../../scripts/provider-rca-main.cjs#L103>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3166c7d528e2e375"></a>

## discover

[scripts/provider-rca-main.cjs:111](<../../../../../scripts/provider-rca-main.cjs#L111>) · MethodDeclaration · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

Read configured status and public model IDs, without inference or returning credentials.

Purpose evidence: jsdoc.

Lexical owner: [scripts/provider-rca-main.cjs](<provider-rca-main.cjs.md#s-b21a107abae20886>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [CredentialStore.status](<../electron/ai/credential-store.cjs.md#s-6deac3cdad9379fd>) — [scripts/provider-rca-main.cjs:113](<../../../../../scripts/provider-rca-main.cjs#L113>)
- [CredentialStore.get](<../electron/ai/credential-store.cjs.md#s-99efcd0ee33c1552>) — [scripts/provider-rca-main.cjs:124](<../../../../../scripts/provider-rca-main.cjs#L124>)

**Called by (statically resolved):**

- [main.&lt;anonymous@34:42&gt;](<provider-rca.cjs.md#s-7ba7ffa5bb342751>) — [scripts/provider-rca.cjs:34](<../../../../../scripts/provider-rca.cjs#L34>)

Unresolved / external call sites: 11.

- Object.entries — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:112](<../../../../../scripts/provider-rca-main.cjs#L112>)
- provider.listModels — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:132](<../../../../../scripts/provider-rca-main.cjs#L132>)
- models .filter((m) =&gt; /llama&#124;mistral&#124;gemma&#124;nemotron/i.test(m.name)) .map((m) =&gt; m.name) .slice — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:134](<../../../../../scripts/provider-rca-main.cjs#L134>)
- models .filter((m) =&gt; /llama&#124;mistral&#124;gemma&#124;nemotron/i.test(m.name)) .map — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:134](<../../../../../scripts/provider-rca-main.cjs#L134>)
- models .filter — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:134](<../../../../../scripts/provider-rca-main.cjs#L134>)
- preferred .filter(Boolean) .find — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:151](<../../../../../scripts/provider-rca-main.cjs#L151>)
- preferred .filter — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:151](<../../../../../scripts/provider-rca-main.cjs#L151>)
- models.find — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:154](<../../../../../scripts/provider-rca-main.cjs#L154>)
- 3 additional sites in [symbol-index.json](<../../symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-dce9c8f9ac203ea5"></a>

## discover.&lt;anonymous@135:19&gt;

[scripts/provider-rca-main.cjs:135](<../../../../../scripts/provider-rca-main.cjs#L135>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [discover](<provider-rca-main.cjs.md#s-3166c7d528e2e375>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| m | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- /llama&#124;mistral&#124;gemma&#124;nemotron/i.test — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:135](<../../../../../scripts/provider-rca-main.cjs#L135>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3339bd60b506bb0b"></a>

## discover.&lt;anonymous@136:16&gt;

[scripts/provider-rca-main.cjs:136](<../../../../../scripts/provider-rca-main.cjs#L136>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [discover](<provider-rca-main.cjs.md#s-3166c7d528e2e375>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| m | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-828ea32d6b344587"></a>

## discover.&lt;anonymous@153:19&gt;

[scripts/provider-rca-main.cjs:153](<../../../../../scripts/provider-rca-main.cjs#L153>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [discover](<provider-rca-main.cjs.md#s-3166c7d528e2e375>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| name | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- models.some — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:153](<../../../../../scripts/provider-rca-main.cjs#L153>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-af9654a6c1e40bf1"></a>

## discover.&lt;anonymous@153:19&gt;.&lt;anonymous@153:41&gt;

[scripts/provider-rca-main.cjs:153](<../../../../../scripts/provider-rca-main.cjs#L153>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [discover.&lt;anonymous@153:19&gt;](<provider-rca-main.cjs.md#s-828ea32d6b344587>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| m | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3125db8815495636"></a>

## discover.&lt;anonymous@154:23&gt;

[scripts/provider-rca-main.cjs:154](<../../../../../scripts/provider-rca-main.cjs#L154>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [discover](<provider-rca-main.cjs.md#s-3166c7d528e2e375>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| m | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- /llama.*(?:8b&#124;3b)&#124;mistral.*7b/i.test — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:154](<../../../../../scripts/provider-rca-main.cjs#L154>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d25a3d7fccf2615a"></a>

## discover.&lt;anonymous@158:23&gt;

[scripts/provider-rca-main.cjs:158](<../../../../../scripts/provider-rca-main.cjs#L158>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [discover](<provider-rca-main.cjs.md#s-3166c7d528e2e375>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| m | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-350ecc399071611e"></a>

## discover.&lt;anonymous@161:25&gt;

[scripts/provider-rca-main.cjs:161](<../../../../../scripts/provider-rca-main.cjs#L161>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [discover](<provider-rca-main.cjs.md#s-3166c7d528e2e375>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| m | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9ddf54828d5f0b82"></a>

## direct

[scripts/provider-rca-main.cjs:170](<../../../../../scripts/provider-rca-main.cjs#L170>) · MethodDeclaration · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

Raw native non-streaming call: bypasses adapter.complete, router, context and agent runtime.

Purpose evidence: jsdoc.

Lexical owner: [scripts/provider-rca-main.cjs](<provider-rca-main.cjs.md#s-b21a107abae20886>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| providerId | any | compiler-inferred | required |
| model | any | compiler-inferred | required |
| outputLimit | number | compiler-inferred | optional, default present |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [stage](<provider-rca-main.cjs.md#s-91f9c76f0fb7c247>) — [scripts/provider-rca-main.cjs:190](<../../../../../scripts/provider-rca-main.cjs#L190>)
- [stage](<provider-rca-main.cjs.md#s-91f9c76f0fb7c247>) — [scripts/provider-rca-main.cjs:194](<../../../../../scripts/provider-rca-main.cjs#L194>)
- [stage](<provider-rca-main.cjs.md#s-91f9c76f0fb7c247>) — [scripts/provider-rca-main.cjs:195](<../../../../../scripts/provider-rca-main.cjs#L195>)
- [stage](<provider-rca-main.cjs.md#s-91f9c76f0fb7c247>) — [scripts/provider-rca-main.cjs:196](<../../../../../scripts/provider-rca-main.cjs#L196>)
- [stage](<provider-rca-main.cjs.md#s-91f9c76f0fb7c247>) — [scripts/provider-rca-main.cjs:200](<../../../../../scripts/provider-rca-main.cjs#L200>)
- [stage](<provider-rca-main.cjs.md#s-91f9c76f0fb7c247>) — [scripts/provider-rca-main.cjs:269](<../../../../../scripts/provider-rca-main.cjs#L269>)
- [stage](<provider-rca-main.cjs.md#s-91f9c76f0fb7c247>) — [scripts/provider-rca-main.cjs:275](<../../../../../scripts/provider-rca-main.cjs#L275>)

**Called by (statically resolved):**

- [main.&lt;anonymous@41:13&gt;](<provider-rca.cjs.md#s-360d298ef138d553>) — [scripts/provider-rca.cjs:42](<../../../../../scripts/provider-rca.cjs#L42>)
- [main.&lt;anonymous@354:11&gt;](<provider-rca.cjs.md#s-d46616059638cb3e>) — [scripts/provider-rca.cjs:354](<../../../../../scripts/provider-rca.cjs#L354>)
- [main.&lt;anonymous@366:34&gt;](<provider-rca.cjs.md#s-d2a72a9260e7ed23>) — [scripts/provider-rca.cjs:367](<../../../../../scripts/provider-rca.cjs#L367>)

Unresolved / external call sites: 7.

- crypto.randomUUID — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:171](<../../../../../scripts/provider-rca-main.cjs#L171>)
- performance.now — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:172](<../../../../../scripts/provider-rca-main.cjs#L172>)
- providers&#91;providerId&#93;.request — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:202](<../../../../../scripts/provider-rca-main.cjs#L202>)
- JSON.stringify — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:206](<../../../../../scripts/provider-rca-main.cjs#L206>)
- Math.round — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:274](<../../../../../scripts/provider-rca-main.cjs#L274>)
- performance.now — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:274](<../../../../../scripts/provider-rca-main.cjs#L274>)
- report.requests.push — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:276](<../../../../../scripts/provider-rca-main.cjs#L276>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d68d110fca4fb98c"></a>

## direct.&lt;anonymous@216:9&gt;

[scripts/provider-rca-main.cjs:216](<../../../../../scripts/provider-rca-main.cjs#L216>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [direct](<provider-rca-main.cjs.md#s-9ddf54828d5f0b82>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| response | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [stage](<provider-rca-main.cjs.md#s-91f9c76f0fb7c247>) — [scripts/provider-rca-main.cjs:218](<../../../../../scripts/provider-rca-main.cjs#L218>)
- [safeText](<provider-rca-main.cjs.md#s-4a270d072631acbb>) — [scripts/provider-rca-main.cjs:234](<../../../../../scripts/provider-rca-main.cjs#L234>)
- [stage](<provider-rca-main.cjs.md#s-91f9c76f0fb7c247>) — [scripts/provider-rca-main.cjs:246](<../../../../../scripts/provider-rca-main.cjs#L246>)
- [stage](<provider-rca-main.cjs.md#s-91f9c76f0fb7c247>) — [scripts/provider-rca-main.cjs:249](<../../../../../scripts/provider-rca-main.cjs#L249>)
- [stage](<provider-rca-main.cjs.md#s-91f9c76f0fb7c247>) — [scripts/provider-rca-main.cjs:256](<../../../../../scripts/provider-rca-main.cjs#L256>)
- [stage](<provider-rca-main.cjs.md#s-91f9c76f0fb7c247>) — [scripts/provider-rca-main.cjs:257](<../../../../../scripts/provider-rca-main.cjs#L257>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 7.

- response.json — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:221](<../../../../../scripts/provider-rca-main.cjs#L221>)
- Array.isArray — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:227](<../../../../../scripts/provider-rca-main.cjs#L227>)
- content .filter((p) =&gt; p.type === "text") .map((p) =&gt; p.text ?? "") .join — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:228](<../../../../../scripts/provider-rca-main.cjs#L228>)
- content .filter((p) =&gt; p.type === "text") .map — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:228](<../../../../../scripts/provider-rca-main.cjs#L228>)
- content .filter — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:228](<../../../../../scripts/provider-rca-main.cjs#L228>)
- Boolean — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:235](<../../../../../scripts/provider-rca-main.cjs#L235>)
- text.trim — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:255](<../../../../../scripts/provider-rca-main.cjs#L255>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d5e6b2752fe81bab"></a>

## direct.&lt;anonymous@216:9&gt;.&lt;anonymous@229:29&gt;

[scripts/provider-rca-main.cjs:229](<../../../../../scripts/provider-rca-main.cjs#L229>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [direct.&lt;anonymous@216:9&gt;](<provider-rca-main.cjs.md#s-d68d110fca4fb98c>).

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

<a id="s-c13ca0514ed21278"></a>

## direct.&lt;anonymous@216:9&gt;.&lt;anonymous@230:26&gt;

[scripts/provider-rca-main.cjs:230](<../../../../../scripts/provider-rca-main.cjs#L230>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [direct.&lt;anonymous@216:9&gt;](<provider-rca-main.cjs.md#s-d68d110fca4fb98c>).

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

No direct static call/import association found; coverage unknown.

<a id="s-d77b9ae3a4216917"></a>

## &lt;anonymous@280:34&gt;

[scripts/provider-rca-main.cjs:280](<../../../../../scripts/provider-rca-main.cjs#L280>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/provider-rca-main.cjs](<provider-rca-main.cjs.md#s-b21a107abae20886>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| _ | any | compiler-inferred | required |
| window | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- window.webContents.setBackgroundThrottling — external-or-dynamic-dispatch; [scripts/provider-rca-main.cjs:281](<../../../../../scripts/provider-rca-main.cjs#L281>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
