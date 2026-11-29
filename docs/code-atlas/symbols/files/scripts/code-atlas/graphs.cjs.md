# scripts/code-atlas/graphs.cjs: symbols

[Atlas](<../../../../README.md>) / [Development and acceptance tooling](<../../../../modules/tooling.md>) / [scripts/code-atlas/graphs.cjs:1](<../../../../../../scripts/code-atlas/graphs.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/code-atlas/graphs.cjs](<graphs.cjs.md#s-f16f4902001a59e6>) (Module)
- [xml](<graphs.cjs.md#s-e5d20f92d62851ad>) (FunctionDeclaration)
- [xml.&lt;anonymous@7:5&gt;](<graphs.cjs.md#s-335aa43f34eb966f>) (ArrowFunction)
- [dependencySvg](<graphs.cjs.md#s-6f46d2d1d02212ec>) (FunctionDeclaration)
- [dependencySvg.&lt;anonymous@34:19&gt;](<graphs.cjs.md#s-c8650026870548ac>) (ArrowFunction)
- [dependencySvg.&lt;anonymous@34:19&gt;.&lt;anonymous@39:21&gt;](<graphs.cjs.md#s-591837bbcd65ee2f>) (ArrowFunction)
- [dependencySvg.&lt;anonymous@34:19&gt;.&lt;anonymous@39:21&gt;.&lt;anonymous@41:9&gt;](<graphs.cjs.md#s-5ad6eb5cfea13449>) (ArrowFunction)
- [selectCallEdges](<graphs.cjs.md#s-b19bd635a203dc1c>) (FunctionDeclaration)
- [selectCallEdges.&lt;anonymous@61:41&gt;](<graphs.cjs.md#s-d24baad77824a83b>) (ArrowFunction)
- [selectCallEdges.&lt;anonymous@78:7&gt;](<graphs.cjs.md#s-e0a9eaae964ee440>) (ArrowFunction)
- [selectCallEdges.&lt;anonymous@82:7&gt;](<graphs.cjs.md#s-7d749013f6dbf5e5>) (ArrowFunction)
- [selectCallEdges.&lt;anonymous@84:16&gt;](<graphs.cjs.md#s-975cfa855bb388b9>) (ArrowFunction)
- [selectCallEdges.&lt;anonymous@126:15&gt;](<graphs.cjs.md#s-8f1cf0e19d4b0ea8>) (ArrowFunction)
- [selectCallEdges.&lt;anonymous@138:13&gt;](<graphs.cjs.md#s-ba6c150a07457035>) (ArrowFunction)
- [callSvg](<graphs.cjs.md#s-3a0a7b8834ba1aa4>) (FunctionDeclaration)
- [callSvg.&lt;anonymous@161:41&gt;](<graphs.cjs.md#s-8ee19e3a091543b3>) (ArrowFunction)
- [callSvg.&lt;anonymous@173:17&gt;](<graphs.cjs.md#s-7f414df956a95ab4>) (ArrowFunction)
- [callSvg.&lt;anonymous@173:17&gt;.&lt;anonymous@175:54&gt;](<graphs.cjs.md#s-bd4adf07f479cd0a>) (ArrowFunction)

<a id="s-f16f4902001a59e6"></a>

## scripts/code-atlas/graphs.cjs

[scripts/code-atlas/graphs.cjs:1](<../../../../../../scripts/code-atlas/graphs.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- require — module-loader; [scripts/code-atlas/graphs.cjs:1](<../../../../../../scripts/code-atlas/graphs.cjs#L1>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e5d20f92d62851ad"></a>

## xml

[scripts/code-atlas/graphs.cjs:4](<../../../../../../scripts/code-atlas/graphs.cjs#L4>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

Escapes text/attributes for standalone SVG; indexed source cannot inject markup.

Purpose evidence: jsdoc.

Lexical owner: [scripts/code-atlas/graphs.cjs](<graphs.cjs.md#s-f16f4902001a59e6>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [dependencySvg.&lt;anonymous@34:19&gt;](<graphs.cjs.md#s-c8650026870548ac>) — [scripts/code-atlas/graphs.cjs:37](<../../../../../../scripts/code-atlas/graphs.cjs#L37>)
- [dependencySvg.&lt;anonymous@34:19&gt;](<graphs.cjs.md#s-c8650026870548ac>) — [scripts/code-atlas/graphs.cjs:37](<../../../../../../scripts/code-atlas/graphs.cjs#L37>)
- [dependencySvg.&lt;anonymous@34:19&gt;.&lt;anonymous@39:21&gt;](<graphs.cjs.md#s-591837bbcd65ee2f>) — [scripts/code-atlas/graphs.cjs:45](<../../../../../../scripts/code-atlas/graphs.cjs#L45>)
- [dependencySvg.&lt;anonymous@34:19&gt;.&lt;anonymous@39:21&gt;](<graphs.cjs.md#s-591837bbcd65ee2f>) — [scripts/code-atlas/graphs.cjs:45](<../../../../../../scripts/code-atlas/graphs.cjs#L45>)
- [callSvg.&lt;anonymous@173:17&gt;.&lt;anonymous@175:54&gt;](<graphs.cjs.md#s-bd4adf07f479cd0a>) — [scripts/code-atlas/graphs.cjs:178](<../../../../../../scripts/code-atlas/graphs.cjs#L178>)
- [callSvg.&lt;anonymous@173:17&gt;.&lt;anonymous@175:54&gt;](<graphs.cjs.md#s-bd4adf07f479cd0a>) — [scripts/code-atlas/graphs.cjs:178](<../../../../../../scripts/code-atlas/graphs.cjs#L178>)
- [callSvg.&lt;anonymous@173:17&gt;.&lt;anonymous@175:54&gt;](<graphs.cjs.md#s-bd4adf07f479cd0a>) — [scripts/code-atlas/graphs.cjs:178](<../../../../../../scripts/code-atlas/graphs.cjs#L178>)

Unresolved / external call sites: 2.

- String(value).replace — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:5](<../../../../../../scripts/code-atlas/graphs.cjs#L5>)
- String — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:5](<../../../../../../scripts/code-atlas/graphs.cjs#L5>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-335aa43f34eb966f"></a>

## xml.&lt;anonymous@7:5&gt;

[scripts/code-atlas/graphs.cjs:7](<../../../../../../scripts/code-atlas/graphs.cjs#L7>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [xml](<graphs.cjs.md#s-e5d20f92d62851ad>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| character | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6f46d2d1d02212ec"></a>

## dependencySvg

[scripts/code-atlas/graphs.cjs:19](<../../../../../../scripts/code-atlas/graphs.cjs#L19>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

Renders a deterministic adjacency matrix with hyperlinks, avoiding overlapping graph edges at repository scale.

Purpose evidence: jsdoc.

Exported as: dependencySvg ([scripts/code-atlas/graphs.cjs:1](<../../../../../../scripts/code-atlas/graphs.cjs#L1>)).

Lexical owner: [scripts/code-atlas/graphs.cjs](<graphs.cjs.md#s-f16f4902001a59e6>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| modules | any | compiler-inferred | required |
| edges | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [render](<render.cjs.md#s-3ce6b06b955629ed>) — [scripts/code-atlas/render.cjs:609](<../../../../../../scripts/code-atlas/render.cjs#L609>)

Unresolved / external call sites: 3.

- modules.forEach — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:34](<../../../../../../scripts/code-atlas/graphs.cjs#L34>)
- parts.push — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:53](<../../../../../../scripts/code-atlas/graphs.cjs#L53>)
- parts.join — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:56](<../../../../../../scripts/code-atlas/graphs.cjs#L56>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c8650026870548ac"></a>

## dependencySvg.&lt;anonymous@34:19&gt;

[scripts/code-atlas/graphs.cjs:34](<../../../../../../scripts/code-atlas/graphs.cjs#L34>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [dependencySvg](<graphs.cjs.md#s-6f46d2d1d02212ec>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| module | any | compiler-inferred | required |
| i | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [xml](<graphs.cjs.md#s-e5d20f92d62851ad>) — [scripts/code-atlas/graphs.cjs:37](<../../../../../../scripts/code-atlas/graphs.cjs#L37>)
- [xml](<graphs.cjs.md#s-e5d20f92d62851ad>) — [scripts/code-atlas/graphs.cjs:37](<../../../../../../scripts/code-atlas/graphs.cjs#L37>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- parts.push — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:36](<../../../../../../scripts/code-atlas/graphs.cjs#L36>)
- modules.forEach — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:39](<../../../../../../scripts/code-atlas/graphs.cjs#L39>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-591837bbcd65ee2f"></a>

## dependencySvg.&lt;anonymous@34:19&gt;.&lt;anonymous@39:21&gt;

[scripts/code-atlas/graphs.cjs:39](<../../../../../../scripts/code-atlas/graphs.cjs#L39>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [dependencySvg.&lt;anonymous@34:19&gt;](<graphs.cjs.md#s-c8650026870548ac>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| target | any | compiler-inferred | required |
| j | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [xml](<graphs.cjs.md#s-e5d20f92d62851ad>) — [scripts/code-atlas/graphs.cjs:45](<../../../../../../scripts/code-atlas/graphs.cjs#L45>)
- [xml](<graphs.cjs.md#s-e5d20f92d62851ad>) — [scripts/code-atlas/graphs.cjs:45](<../../../../../../scripts/code-atlas/graphs.cjs#L45>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- edges.find — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:40](<../../../../../../scripts/code-atlas/graphs.cjs#L40>)
- parts.push — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:44](<../../../../../../scripts/code-atlas/graphs.cjs#L44>)
- parts.push — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:48](<../../../../../../scripts/code-atlas/graphs.cjs#L48>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-5ad6eb5cfea13449"></a>

## dependencySvg.&lt;anonymous@34:19&gt;.&lt;anonymous@39:21&gt;.&lt;anonymous@41:9&gt;

[scripts/code-atlas/graphs.cjs:41](<../../../../../../scripts/code-atlas/graphs.cjs#L41>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [dependencySvg.&lt;anonymous@34:19&gt;.&lt;anonymous@39:21&gt;](<graphs.cjs.md#s-591837bbcd65ee2f>).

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

<a id="s-b19bd635a203dc1c"></a>

## selectCallEdges

[scripts/code-atlas/graphs.cjs:60](<../../../../../../scripts/code-atlas/graphs.cjs#L60>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

Selects a bounded set of real function-to-function edges at key boundaries; the complete graph remains in JSON.

Purpose evidence: jsdoc.

Exported as: selectCallEdges ([scripts/code-atlas/graphs.cjs:1](<../../../../../../scripts/code-atlas/graphs.cjs#L1>)).

Lexical owner: [scripts/code-atlas/graphs.cjs](<graphs.cjs.md#s-f16f4902001a59e6>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| data | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [render](<render.cjs.md#s-3ce6b06b955629ed>) — [scripts/code-atlas/render.cjs:589](<../../../../../../scripts/code-atlas/render.cjs#L589>)

Unresolved / external call sites: 15.

- Map — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:61](<../../../../../../scripts/code-atlas/graphs.cjs#L61>)
- data.symbols.map — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:61](<../../../../../../scripts/code-atlas/graphs.cjs#L61>)
- Map — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:62](<../../../../../../scripts/code-atlas/graphs.cjs#L62>)
- data.symbols.find — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:77](<../../../../../../scripts/code-atlas/graphs.cjs#L77>)
- data.calls.filter — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:81](<../../../../../../scripts/code-atlas/graphs.cjs#L81>)
- edges.sort — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:84](<../../../../../../scripts/code-atlas/graphs.cjs#L84>)
- selected.has — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:100](<../../../../../../scripts/code-atlas/graphs.cjs#L100>)
- selected.set — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:101](<../../../../../../scripts/code-atlas/graphs.cjs#L101>)
- 7 additional sites in [symbol-index.json](<../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d24baad77824a83b"></a>

## selectCallEdges.&lt;anonymous@61:41&gt;

[scripts/code-atlas/graphs.cjs:61](<../../../../../../scripts/code-atlas/graphs.cjs#L61>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [selectCallEdges](<graphs.cjs.md#s-b19bd635a203dc1c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| symbol | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e0a9eaae964ee440"></a>

## selectCallEdges.&lt;anonymous@78:7&gt;

[scripts/code-atlas/graphs.cjs:78](<../../../../../../scripts/code-atlas/graphs.cjs#L78>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [selectCallEdges](<graphs.cjs.md#s-b19bd635a203dc1c>).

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

<a id="s-7d749013f6dbf5e5"></a>

## selectCallEdges.&lt;anonymous@82:7&gt;

[scripts/code-atlas/graphs.cjs:82](<../../../../../../scripts/code-atlas/graphs.cjs#L82>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [selectCallEdges](<graphs.cjs.md#s-b19bd635a203dc1c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| edge | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- byId.get — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:82](<../../../../../../scripts/code-atlas/graphs.cjs#L82>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-975cfa855bb388b9"></a>

## selectCallEdges.&lt;anonymous@84:16&gt;

[scripts/code-atlas/graphs.cjs:84](<../../../../../../scripts/code-atlas/graphs.cjs#L84>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [selectCallEdges](<graphs.cjs.md#s-b19bd635a203dc1c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |
| b | any | compiler-inferred | required |

Returns: number (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [compare](<analyze.cjs.md#s-0f547bdcda50a0a0>) — [scripts/code-atlas/graphs.cjs:91](<../../../../../../scripts/code-atlas/graphs.cjs#L91>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- byId.get — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:85](<../../../../../../scripts/code-atlas/graphs.cjs#L85>)
- byId.get — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:86](<../../../../../../scripts/code-atlas/graphs.cjs#L86>)
- Number — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:90](<../../../../../../scripts/code-atlas/graphs.cjs#L90>)
- Number — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:90](<../../../../../../scripts/code-atlas/graphs.cjs#L90>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8f1cf0e19d4b0ea8"></a>

## selectCallEdges.&lt;anonymous@126:15&gt;

[scripts/code-atlas/graphs.cjs:126](<../../../../../../scripts/code-atlas/graphs.cjs#L126>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [selectCallEdges](<graphs.cjs.md#s-b19bd635a203dc1c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| edge | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- byId.get — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:127](<../../../../../../scripts/code-atlas/graphs.cjs#L127>)
- byId.get — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:128](<../../../../../../scripts/code-atlas/graphs.cjs#L128>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ba6c150a07457035"></a>

## selectCallEdges.&lt;anonymous@138:13&gt;

[scripts/code-atlas/graphs.cjs:138](<../../../../../../scripts/code-atlas/graphs.cjs#L138>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [selectCallEdges](<graphs.cjs.md#s-b19bd635a203dc1c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |
| b | any | compiler-inferred | required |

Returns: 0 &#124; 1 &#124; -1 (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [compare](<analyze.cjs.md#s-0f547bdcda50a0a0>) — [scripts/code-atlas/graphs.cjs:139](<../../../../../../scripts/code-atlas/graphs.cjs#L139>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- byId.get — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:140](<../../../../../../scripts/code-atlas/graphs.cjs#L140>)
- byId.get — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:140](<../../../../../../scripts/code-atlas/graphs.cjs#L140>)
- byId.get — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:141](<../../../../../../scripts/code-atlas/graphs.cjs#L141>)
- byId.get — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:141](<../../../../../../scripts/code-atlas/graphs.cjs#L141>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3a0a7b8834ba1aa4"></a>

## callSvg

[scripts/code-atlas/graphs.cjs:160](<../../../../../../scripts/code-atlas/graphs.cjs#L160>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

Renders actual symbol pairs as a readable call graph excerpt, linking every node to its complete caller/callee page.

Purpose evidence: jsdoc.

Exported as: callSvg ([scripts/code-atlas/graphs.cjs:1](<../../../../../../scripts/code-atlas/graphs.cjs#L1>)).

Lexical owner: [scripts/code-atlas/graphs.cjs](<graphs.cjs.md#s-f16f4902001a59e6>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| data | any | compiler-inferred | required |
| edges | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [render](<render.cjs.md#s-3ce6b06b955629ed>) — [scripts/code-atlas/render.cjs:611](<../../../../../../scripts/code-atlas/render.cjs#L611>)

Unresolved / external call sites: 6.

- Map — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:161](<../../../../../../scripts/code-atlas/graphs.cjs#L161>)
- data.symbols.map — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:161](<../../../../../../scripts/code-atlas/graphs.cjs#L161>)
- Math.max — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:162](<../../../../../../scripts/code-atlas/graphs.cjs#L162>)
- edges.forEach — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:173](<../../../../../../scripts/code-atlas/graphs.cjs#L173>)
- parts.push — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:185](<../../../../../../scripts/code-atlas/graphs.cjs#L185>)
- parts.join — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:186](<../../../../../../scripts/code-atlas/graphs.cjs#L186>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8ee19e3a091543b3"></a>

## callSvg.&lt;anonymous@161:41&gt;

[scripts/code-atlas/graphs.cjs:161](<../../../../../../scripts/code-atlas/graphs.cjs#L161>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [callSvg](<graphs.cjs.md#s-3a0a7b8834ba1aa4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| symbol | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7f414df956a95ab4"></a>

## callSvg.&lt;anonymous@173:17&gt;

[scripts/code-atlas/graphs.cjs:173](<../../../../../../scripts/code-atlas/graphs.cjs#L173>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [callSvg](<graphs.cjs.md#s-3a0a7b8834ba1aa4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| edge | any | compiler-inferred | required |
| i | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- &#91;byId.get(edge.from), byId.get(edge.to)&#93;.forEach — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:175](<../../../../../../scripts/code-atlas/graphs.cjs#L175>)
- byId.get — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:175](<../../../../../../scripts/code-atlas/graphs.cjs#L175>)
- byId.get — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:175](<../../../../../../scripts/code-atlas/graphs.cjs#L175>)
- parts.push — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:181](<../../../../../../scripts/code-atlas/graphs.cjs#L181>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-bd4adf07f479cd0a"></a>

## callSvg.&lt;anonymous@173:17&gt;.&lt;anonymous@175:54&gt;

[scripts/code-atlas/graphs.cjs:175](<../../../../../../scripts/code-atlas/graphs.cjs#L175>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [callSvg.&lt;anonymous@173:17&gt;](<graphs.cjs.md#s-7f414df956a95ab4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| symbol | any | compiler-inferred | required |
| side | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [xml](<graphs.cjs.md#s-e5d20f92d62851ad>) — [scripts/code-atlas/graphs.cjs:178](<../../../../../../scripts/code-atlas/graphs.cjs#L178>)
- [xml](<graphs.cjs.md#s-e5d20f92d62851ad>) — [scripts/code-atlas/graphs.cjs:178](<../../../../../../scripts/code-atlas/graphs.cjs#L178>)
- [xml](<graphs.cjs.md#s-e5d20f92d62851ad>) — [scripts/code-atlas/graphs.cjs:178](<../../../../../../scripts/code-atlas/graphs.cjs#L178>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- parts.push — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:177](<../../../../../../scripts/code-atlas/graphs.cjs#L177>)
- symbol.qualifiedName.slice — external-or-dynamic-dispatch; [scripts/code-atlas/graphs.cjs:178](<../../../../../../scripts/code-atlas/graphs.cjs#L178>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
