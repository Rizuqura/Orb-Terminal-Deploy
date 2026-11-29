# scripts/acceptance/electron-front-office-smoke-main.cjs: symbols

[Atlas](<../../../../README.md>) / [Development and acceptance tooling](<../../../../modules/tooling.md>) / [scripts/acceptance/electron-front-office-smoke-main.cjs:1](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/acceptance/electron-front-office-smoke-main.cjs](<electron-front-office-smoke-main.cjs.md#s-a2dbd42e272ef9e9>) (Module)
- [&lt;anonymous@20:20&gt;](<electron-front-office-smoke-main.cjs.md#s-bcb716265770c8c9>) (ArrowFunction)
- [&lt;anonymous@20:20&gt;.&lt;anonymous@64:30&gt;](<electron-front-office-smoke-main.cjs.md#s-24243b6d45c0f517>) (ArrowFunction)
- [&lt;anonymous@20:20&gt;.&lt;anonymous@79:28&gt;](<electron-front-office-smoke-main.cjs.md#s-8b21a108902ad0b2>) (ArrowFunction)
- [&lt;anonymous@20:20&gt;.&lt;anonymous@79:28&gt;.&lt;anonymous@84:15&gt;](<electron-front-office-smoke-main.cjs.md#s-bf09a969ee1e9353>) (ArrowFunction)
- [&lt;anonymous@20:20&gt;.event](<electron-front-office-smoke-main.cjs.md#s-141146836e075b27>) (ArrowFunction)
- [&lt;anonymous@20:20&gt;.start](<electron-front-office-smoke-main.cjs.md#s-a63294e5b4d8ad1e>) (MethodDeclaration)
- [&lt;anonymous@20:20&gt;.start.&lt;anonymous@113:32&gt;](<electron-front-office-smoke-main.cjs.md#s-5f7a8fc6bab26fca>) (ArrowFunction)
- [&lt;anonymous@20:20&gt;.start.&lt;anonymous@142:15&gt;](<electron-front-office-smoke-main.cjs.md#s-978633e53fe711fe>) (ArrowFunction)
- [&lt;anonymous@20:20&gt;.cancel](<electron-front-office-smoke-main.cjs.md#s-03acbd04ca6c8dba>) (MethodDeclaration)
- [&lt;anonymous@163:34&gt;](<electron-front-office-smoke-main.cjs.md#s-3c23612d7008c36c>) (ArrowFunction)

<a id="s-a2dbd42e272ef9e9"></a>

## scripts/acceptance/electron-front-office-smoke-main.cjs

[scripts/acceptance/electron-front-office-smoke-main.cjs:1](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [createOnlineSmokeFetch](<../fixtures/online-smoke-fetch.cjs.md#s-973fc4236a88815b>) — [scripts/acceptance/electron-front-office-smoke-main.cjs:12](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L12>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 9.

- require — module-loader; [scripts/acceptance/electron-front-office-smoke-main.cjs:2](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L2>)
- require — module-loader; [scripts/acceptance/electron-front-office-smoke-main.cjs:3](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L3>)
- require — module-loader; [scripts/acceptance/electron-front-office-smoke-main.cjs:4](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L4>)
- Error — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:6](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L6>)
- app.setPath — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:7](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L7>)
- fs.mkdirSync — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:8](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L8>)
- require — module-loader; [scripts/acceptance/electron-front-office-smoke-main.cjs:11](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L11>)
- app.on — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:163](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L163>)
- 1 additional sites in [symbol-index.json](<../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-bcb716265770c8c9"></a>

## &lt;anonymous@20:20&gt;

[scripts/acceptance/electron-front-office-smoke-main.cjs:20](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L20>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/acceptance/electron-front-office-smoke-main.cjs](<electron-front-office-smoke-main.cjs.md#s-a2dbd42e272ef9e9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| url | any | compiler-inferred | required |
| init | {} | compiler-inferred | optional, default present |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 19.

- URL — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:21](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L21>)
- Response — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:27](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L27>)
- Response.json — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:28](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L28>)
- JSON.parse — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:63](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L63>)
- body.messages?.every — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:64](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L64>)
- Response — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:66](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L66>)
- state.requests.push — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:67](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L67>)
- Response — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:72](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L72>)
- 11 additional sites in [symbol-index.json](<../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-24243b6d45c0f517"></a>

## &lt;anonymous@20:20&gt;.&lt;anonymous@64:30&gt;

[scripts/acceptance/electron-front-office-smoke-main.cjs:64](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L64>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@20:20&gt;](<electron-front-office-smoke-main.cjs.md#s-bcb716265770c8c9>).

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

<a id="s-8b21a108902ad0b2"></a>

## &lt;anonymous@20:20&gt;.&lt;anonymous@79:28&gt;

[scripts/acceptance/electron-front-office-smoke-main.cjs:79](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L79>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@20:20&gt;](<electron-front-office-smoke-main.cjs.md#s-bcb716265770c8c9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| _ | any | compiler-inferred | required |
| reject | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- reject — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:80](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L80>)
- init.signal.addEventListener — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:82](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L82>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-bf09a969ee1e9353"></a>

## &lt;anonymous@20:20&gt;.&lt;anonymous@79:28&gt;.&lt;anonymous@84:15&gt;

[scripts/acceptance/electron-front-office-smoke-main.cjs:84](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L84>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@20:20&gt;.&lt;anonymous@79:28&gt;](<electron-front-office-smoke-main.cjs.md#s-8b21a108902ad0b2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- reject — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:84](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L84>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-141146836e075b27"></a>

## &lt;anonymous@20:20&gt;.event

[scripts/acceptance/electron-front-office-smoke-main.cjs:100](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L100>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@20:20&gt;](<electron-front-office-smoke-main.cjs.md#s-bcb716265770c8c9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@20:20&gt;.start](<electron-front-office-smoke-main.cjs.md#s-a63294e5b4d8ad1e>) — [scripts/acceptance/electron-front-office-smoke-main.cjs:106](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L106>)
- [&lt;anonymous@20:20&gt;.start.&lt;anonymous@113:32&gt;](<electron-front-office-smoke-main.cjs.md#s-5f7a8fc6bab26fca>) — [scripts/acceptance/electron-front-office-smoke-main.cjs:116](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L116>)
- [&lt;anonymous@20:20&gt;.start.&lt;anonymous@113:32&gt;](<electron-front-office-smoke-main.cjs.md#s-5f7a8fc6bab26fca>) — [scripts/acceptance/electron-front-office-smoke-main.cjs:124](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L124>)
- [&lt;anonymous@20:20&gt;.start.&lt;anonymous@113:32&gt;](<electron-front-office-smoke-main.cjs.md#s-5f7a8fc6bab26fca>) — [scripts/acceptance/electron-front-office-smoke-main.cjs:132](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L132>)

Unresolved / external call sites: 2.

- encoder.encode — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:101](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L101>)
- JSON.stringify — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:101](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L101>)

**Related tests / acceptance harnesses:**

- [scripts/acceptance/electron-front-office-smoke-main.cjs:106](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L106>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-front-office-smoke-main.cjs:116](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L116>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-front-office-smoke-main.cjs:124](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L124>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-front-office-smoke-main.cjs:132](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L132>) — static-call-site; coverage not established.

<a id="s-a63294e5b4d8ad1e"></a>

## &lt;anonymous@20:20&gt;.start

[scripts/acceptance/electron-front-office-smoke-main.cjs:104](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L104>) · MethodDeclaration · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@20:20&gt;](<electron-front-office-smoke-main.cjs.md#s-bcb716265770c8c9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| controller | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [&lt;anonymous@20:20&gt;.event](<electron-front-office-smoke-main.cjs.md#s-141146836e075b27>) — [scripts/acceptance/electron-front-office-smoke-main.cjs:106](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L106>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- controller.enqueue — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:105](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L105>)
- body.model.replace — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:107](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L107>)
- setTimeout — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:113](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L113>)
- init.signal?.addEventListener — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:140](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L140>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-5f7a8fc6bab26fca"></a>

## &lt;anonymous@20:20&gt;.start.&lt;anonymous@113:32&gt;

[scripts/acceptance/electron-front-office-smoke-main.cjs:113](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L113>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@20:20&gt;.start](<electron-front-office-smoke-main.cjs.md#s-a63294e5b4d8ad1e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [&lt;anonymous@20:20&gt;.event](<electron-front-office-smoke-main.cjs.md#s-141146836e075b27>) — [scripts/acceptance/electron-front-office-smoke-main.cjs:116](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L116>)
- [&lt;anonymous@20:20&gt;.event](<electron-front-office-smoke-main.cjs.md#s-141146836e075b27>) — [scripts/acceptance/electron-front-office-smoke-main.cjs:124](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L124>)
- [&lt;anonymous@20:20&gt;.event](<electron-front-office-smoke-main.cjs.md#s-141146836e075b27>) — [scripts/acceptance/electron-front-office-smoke-main.cjs:132](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L132>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 8.

- controller.enqueue — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:115](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L115>)
- controller.close — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:120](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L120>)
- controller.enqueue — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:123](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L123>)
- body.model.replace — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:125](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L125>)
- controller.enqueue — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:131](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L131>)
- controller.enqueue — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:137](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L137>)
- encoder.encode — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:137](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L137>)
- controller.close — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:138](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L138>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-978633e53fe711fe"></a>

## &lt;anonymous@20:20&gt;.start.&lt;anonymous@142:15&gt;

[scripts/acceptance/electron-front-office-smoke-main.cjs:142](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L142>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@20:20&gt;.start](<electron-front-office-smoke-main.cjs.md#s-a63294e5b4d8ad1e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- clearTimeout — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:143](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L143>)
- controller.error — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:145](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L145>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-03acbd04ca6c8dba"></a>

## &lt;anonymous@20:20&gt;.cancel

[scripts/acceptance/electron-front-office-smoke-main.cjs:151](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L151>) · MethodDeclaration · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@20:20&gt;](<electron-front-office-smoke-main.cjs.md#s-bcb716265770c8c9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- clearTimeout — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:152](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L152>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3c23612d7008c36c"></a>

## &lt;anonymous@163:34&gt;

[scripts/acceptance/electron-front-office-smoke-main.cjs:163](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L163>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/acceptance/electron-front-office-smoke-main.cjs](<electron-front-office-smoke-main.cjs.md#s-a2dbd42e272ef9e9>).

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

- window.webContents.setBackgroundThrottling — external-or-dynamic-dispatch; [scripts/acceptance/electron-front-office-smoke-main.cjs:164](<../../../../../../scripts/acceptance/electron-front-office-smoke-main.cjs#L164>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
