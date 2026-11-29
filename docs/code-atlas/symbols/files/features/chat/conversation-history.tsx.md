# features/chat/conversation-history.tsx: symbols

[Atlas](<../../../../README.md>) / [Conversation presentation](<../../../../modules/portal-chat.md>) / [features/chat/conversation-history.tsx:1](<../../../../../../features/chat/conversation-history.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/chat/conversation-history.tsx](<conversation-history.tsx.md#s-cf5589fb4953d43a>) (Module)
- [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>) (FunctionDeclaration)
- [ConversationHistory.&lt;anonymous@18:14&gt;](<conversation-history.tsx.md#s-38f3eacfa413035c>) (FunctionType)
- [ConversationHistory.&lt;anonymous@20:21&gt;](<conversation-history.tsx.md#s-42d04192f2dccb14>) (FunctionType)
- [ConversationHistory.&lt;anonymous@24:5&gt;](<conversation-history.tsx.md#s-7a7e3dddef1624bf>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@41:13&gt;](<conversation-history.tsx.md#s-3fcac5eb36b77ed5>) (ArrowFunction)
- [ConversationHistory.boxName](<conversation-history.tsx.md#s-400845ddedc33501>) (ArrowFunction)
- [ConversationHistory.boxName.&lt;anonymous@60:28&gt;](<conversation-history.tsx.md#s-3d465327ddf591d7>) (ArrowFunction)
- [ConversationHistory.startRename](<conversation-history.tsx.md#s-d1853e5ba27fdfe7>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@76:22&gt;](<conversation-history.tsx.md#s-bd46ea634e5af4cb>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@93:52&gt;](<conversation-history.tsx.md#s-bffd44ba25a8add8>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@119:13&gt;](<conversation-history.tsx.md#s-6d15898ab6a52406>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@123:24&gt;](<conversation-history.tsx.md#s-b7abf2fb5db07072>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@142:25&gt;](<conversation-history.tsx.md#s-cffcfe95e23b559a>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@159:19&gt;](<conversation-history.tsx.md#s-586bd7e24389394e>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@165:38&gt;](<conversation-history.tsx.md#s-3b77f5c4510105ef>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@174:22&gt;](<conversation-history.tsx.md#s-30e793bf05f44676>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@195:24&gt;](<conversation-history.tsx.md#s-7cfee55e8df22b14>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@221:21&gt;](<conversation-history.tsx.md#s-ad4f49a9efdb7a93>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@242:25&gt;](<conversation-history.tsx.md#s-de245e03795bf640>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@243:26&gt;](<conversation-history.tsx.md#s-c71d828d61812797>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@252:42&gt;](<conversation-history.tsx.md#s-56cae0794ed906ab>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@263:23&gt;](<conversation-history.tsx.md#s-8b776e33d603db96>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@269:24&gt;](<conversation-history.tsx.md#s-525f9cafd04241b2>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@283:21&gt;](<conversation-history.tsx.md#s-155ac7f406e7968e>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@284:18&gt;](<conversation-history.tsx.md#s-22e4ec87c2b4ee87>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@284:18&gt;.&lt;anonymous@299:28&gt;](<conversation-history.tsx.md#s-9662a6e18ad855ef>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@284:18&gt;.&lt;anonymous@314:28&gt;](<conversation-history.tsx.md#s-415b5fde40f92aaa>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@284:18&gt;.&lt;anonymous@321:28&gt;](<conversation-history.tsx.md#s-f7dc29d82df57603>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@341:19&gt;](<conversation-history.tsx.md#s-d944b7c29125f3a2>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@355:22&gt;](<conversation-history.tsx.md#s-b5cba3f97a21fe21>) (ArrowFunction)

<a id="s-cf5589fb4953d43a"></a>

## features/chat/conversation-history.tsx

[features/chat/conversation-history.tsx:1](<../../../../../../features/chat/conversation-history.tsx#L1>) · Module · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6d7ac1ac2fcf1950"></a>

## ConversationHistory

[features/chat/conversation-history.tsx:11](<../../../../../../features/chat/conversation-history.tsx#L11>) · FunctionDeclaration · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: ConversationHistory ([features/chat/conversation-history.tsx:1](<../../../../../../features/chat/conversation-history.tsx#L1>)).

Lexical owner: [features/chat/conversation-history.tsx](<conversation-history.tsx.md#s-cf5589fb4953d43a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   chat,   onCompose,   workspace = false,   onManageContext, } | { chat: ChatController; onCompose: () =&gt; void; workspace?: boolean; onManageContext?: () =&gt; void; } | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [useConfirmation](<../dialogs/use-confirmation.tsx.md#s-68cb241f4bfc872f>) — [features/chat/conversation-history.tsx:40](<../../../../../../features/chat/conversation-history.tsx#L40>)
- [conversationSourceLabel](<source-label.ts.md#s-af86551cff8d3283>) — [features/chat/conversation-history.tsx:106](<../../../../../../features/chat/conversation-history.tsx#L106>)
- [constructionSourceLabel](<source-label.ts.md#s-b8706325f2eec869>) — [features/chat/conversation-history.tsx:114](<../../../../../../features/chat/conversation-history.tsx#L114>)
- [ConversationHistory.boxName](<conversation-history.tsx.md#s-400845ddedc33501>) — [features/chat/conversation-history.tsx:192](<../../../../../../features/chat/conversation-history.tsx#L192>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 19.

- chat.conversations.filter — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:23](<../../../../../../features/chat/conversation-history.tsx#L23>)
- useState — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:26](<../../../../../../features/chat/conversation-history.tsx#L26>)
- useState — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:27](<../../../../../../features/chat/conversation-history.tsx#L27>)
- useState — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:28](<../../../../../../features/chat/conversation-history.tsx#L28>)
- useState — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:29](<../../../../../../features/chat/conversation-history.tsx#L29>)
- useState — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:31](<../../../../../../features/chat/conversation-history.tsx#L31>)
- useState — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:34](<../../../../../../features/chat/conversation-history.tsx#L34>)
- useState — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:35](<../../../../../../features/chat/conversation-history.tsx#L35>)
- 11 additional sites in [symbol-index.json](<../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-38f3eacfa413035c"></a>

## ConversationHistory.&lt;anonymous@18:14&gt;

[features/chat/conversation-history.tsx:18](<../../../../../../features/chat/conversation-history.tsx#L18>) · FunctionType · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (annotation). Declaration only; no runtime body indexed.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-42d04192f2dccb14"></a>

## ConversationHistory.&lt;anonymous@20:21&gt;

[features/chat/conversation-history.tsx:20](<../../../../../../features/chat/conversation-history.tsx#L20>) · FunctionType · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (annotation). Declaration only; no runtime body indexed.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7a7e3dddef1624bf"></a>

## ConversationHistory.&lt;anonymous@24:5&gt;

[features/chat/conversation-history.tsx:24](<../../../../../../features/chat/conversation-history.tsx#L24>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| c | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3fcac5eb36b77ed5"></a>

## ConversationHistory.&lt;anonymous@41:13&gt;

[features/chat/conversation-history.tsx:41](<../../../../../../features/chat/conversation-history.tsx#L41>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 8.

- crypto.randomUUID — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:43](<../../../../../../features/chat/conversation-history.tsx#L43>)
- setIncludeKnowledge — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:50](<../../../../../../features/chat/conversation-history.tsx#L50>)
- Boolean — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:50](<../../../../../../features/chat/conversation-history.tsx#L50>)
- setBoxId — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:51](<../../../../../../features/chat/conversation-history.tsx#L51>)
- setSelectedFile — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:52](<../../../../../../features/chat/conversation-history.tsx#L52>)
- setBoxQuery — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:53](<../../../../../../features/chat/conversation-history.tsx#L53>)
- dialog.current?.showModal — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:54](<../../../../../../features/chat/conversation-history.tsx#L54>)
- dialog.current?.close — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:56](<../../../../../../features/chat/conversation-history.tsx#L56>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-400845ddedc33501"></a>

## ConversationHistory.boxName

[features/chat/conversation-history.tsx:59](<../../../../../../features/chat/conversation-history.tsx#L59>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | string | annotation | optional |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [ConversationHistory.&lt;anonymous@123:24&gt;](<conversation-history.tsx.md#s-b7abf2fb5db07072>) — [features/chat/conversation-history.tsx:126](<../../../../../../features/chat/conversation-history.tsx#L126>)
- [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>) — [features/chat/conversation-history.tsx:192](<../../../../../../features/chat/conversation-history.tsx#L192>)

Unresolved / external call sites: 1.

- chat.contextBoxes.find — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:60](<../../../../../../features/chat/conversation-history.tsx#L60>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3d465327ddf591d7"></a>

## ConversationHistory.boxName.&lt;anonymous@60:28&gt;

[features/chat/conversation-history.tsx:60](<../../../../../../features/chat/conversation-history.tsx#L60>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory.boxName](<conversation-history.tsx.md#s-400845ddedc33501>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| b | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d1853e5ba27fdfe7"></a>

## ConversationHistory.startRename

[features/chat/conversation-history.tsx:62](<../../../../../../features/chat/conversation-history.tsx#L62>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | string | annotation | required |
| value | string | annotation | required |
| kind | "chat" &#124; "box" | annotation | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [ConversationHistory.&lt;anonymous@76:22&gt;](<conversation-history.tsx.md#s-bd46ea634e5af4cb>) — [features/chat/conversation-history.tsx:77](<../../../../../../features/chat/conversation-history.tsx#L77>)
- [ConversationHistory.&lt;anonymous@123:24&gt;](<conversation-history.tsx.md#s-b7abf2fb5db07072>) — [features/chat/conversation-history.tsx:124](<../../../../../../features/chat/conversation-history.tsx#L124>)
- [ConversationHistory.&lt;anonymous@284:18&gt;.&lt;anonymous@314:28&gt;](<conversation-history.tsx.md#s-415b5fde40f92aaa>) — [features/chat/conversation-history.tsx:314](<../../../../../../features/chat/conversation-history.tsx#L314>)

Unresolved / external call sites: 3.

- setEditId — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:63](<../../../../../../features/chat/conversation-history.tsx#L63>)
- setName — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:64](<../../../../../../features/chat/conversation-history.tsx#L64>)
- setEdit — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:65](<../../../../../../features/chat/conversation-history.tsx#L65>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-bd46ea634e5af4cb"></a>

## ConversationHistory.&lt;anonymous@76:22&gt;

[features/chat/conversation-history.tsx:76](<../../../../../../features/chat/conversation-history.tsx#L76>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ConversationHistory.startRename](<conversation-history.tsx.md#s-d1853e5ba27fdfe7>) — [features/chat/conversation-history.tsx:77](<../../../../../../features/chat/conversation-history.tsx#L77>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-bffd44ba25a8add8"></a>

## ConversationHistory.&lt;anonymous@93:52&gt;

[features/chat/conversation-history.tsx:93](<../../../../../../features/chat/conversation-history.tsx#L93>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setHistory — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:93](<../../../../../../features/chat/conversation-history.tsx#L93>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6d15898ab6a52406"></a>

## ConversationHistory.&lt;anonymous@119:13&gt;

[features/chat/conversation-history.tsx:119](<../../../../../../features/chat/conversation-history.tsx#L119>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| box | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b7abf2fb5db07072"></a>

## ConversationHistory.&lt;anonymous@123:24&gt;

[features/chat/conversation-history.tsx:123](<../../../../../../features/chat/conversation-history.tsx#L123>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ConversationHistory.startRename](<conversation-history.tsx.md#s-d1853e5ba27fdfe7>) — [features/chat/conversation-history.tsx:124](<../../../../../../features/chat/conversation-history.tsx#L124>)
- [ConversationHistory.boxName](<conversation-history.tsx.md#s-400845ddedc33501>) — [features/chat/conversation-history.tsx:126](<../../../../../../features/chat/conversation-history.tsx#L126>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-cffcfe95e23b559a"></a>

## ConversationHistory.&lt;anonymous@142:25&gt;

[features/chat/conversation-history.tsx:142](<../../../../../../features/chat/conversation-history.tsx#L142>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| e | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- confirm — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:147](<../../../../../../features/chat/conversation-history.tsx#L147>)
- chat.switchContextBox — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:152](<../../../../../../features/chat/conversation-history.tsx#L152>)
- chat.preselectBox — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:153](<../../../../../../features/chat/conversation-history.tsx#L153>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-586bd7e24389394e"></a>

## ConversationHistory.&lt;anonymous@159:19&gt;

[features/chat/conversation-history.tsx:159](<../../../../../../features/chat/conversation-history.tsx#L159>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| box | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3b77f5c4510105ef"></a>

## ConversationHistory.&lt;anonymous@165:38&gt;

[features/chat/conversation-history.tsx:165](<../../../../../../features/chat/conversation-history.tsx#L165>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| box | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-30e793bf05f44676"></a>

## ConversationHistory.&lt;anonymous@174:22&gt;

[features/chat/conversation-history.tsx:174](<../../../../../../features/chat/conversation-history.tsx#L174>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- setName — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:175](<../../../../../../features/chat/conversation-history.tsx#L175>)
- setEdit — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:176](<../../../../../../features/chat/conversation-history.tsx#L176>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7cfee55e8df22b14"></a>

## ConversationHistory.&lt;anonymous@195:24&gt;

[features/chat/conversation-history.tsx:195](<../../../../../../features/chat/conversation-history.tsx#L195>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- confirm — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:197](<../../../../../../features/chat/conversation-history.tsx#L197>)
- chat.switchContextBox — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:202](<../../../../../../features/chat/conversation-history.tsx#L202>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ad4f49a9efdb7a93"></a>

## ConversationHistory.&lt;anonymous@221:21&gt;

[features/chat/conversation-history.tsx:221](<../../../../../../features/chat/conversation-history.tsx#L221>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| e | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- e.preventDefault — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:222](<../../../../../../features/chat/conversation-history.tsx#L222>)
- chat.rename — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:225](<../../../../../../features/chat/conversation-history.tsx#L225>)
- chat.renameContextBox — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:227](<../../../../../../features/chat/conversation-history.tsx#L227>)
- chat.saveContextBox — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:228](<../../../../../../features/chat/conversation-history.tsx#L228>)
- setEdit — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:229](<../../../../../../features/chat/conversation-history.tsx#L229>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-de245e03795bf640"></a>

## ConversationHistory.&lt;anonymous@242:25&gt;

[features/chat/conversation-history.tsx:242](<../../../../../../features/chat/conversation-history.tsx#L242>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| e | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setName — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:242](<../../../../../../features/chat/conversation-history.tsx#L242>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c71d828d61812797"></a>

## ConversationHistory.&lt;anonymous@243:26&gt;

[features/chat/conversation-history.tsx:243](<../../../../../../features/chat/conversation-history.tsx#L243>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| e | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- e.preventDefault — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:245](<../../../../../../features/chat/conversation-history.tsx#L245>)
- setEdit — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:246](<../../../../../../features/chat/conversation-history.tsx#L246>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-56cae0794ed906ab"></a>

## ConversationHistory.&lt;anonymous@252:42&gt;

[features/chat/conversation-history.tsx:252](<../../../../../../features/chat/conversation-history.tsx#L252>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setEdit — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:252](<../../../../../../features/chat/conversation-history.tsx#L252>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8b776e33d603db96"></a>

## ConversationHistory.&lt;anonymous@263:23&gt;

[features/chat/conversation-history.tsx:263](<../../../../../../features/chat/conversation-history.tsx#L263>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| e | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setQuery — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:263](<../../../../../../features/chat/conversation-history.tsx#L263>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-525f9cafd04241b2"></a>

## ConversationHistory.&lt;anonymous@269:24&gt;

[features/chat/conversation-history.tsx:269](<../../../../../../features/chat/conversation-history.tsx#L269>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- confirm — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:271](<../../../../../../features/chat/conversation-history.tsx#L271>)
- chat.remove — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:276](<../../../../../../features/chat/conversation-history.tsx#L276>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-155ac7f406e7968e"></a>

## ConversationHistory.&lt;anonymous@283:21&gt;

[features/chat/conversation-history.tsx:283](<../../../../../../features/chat/conversation-history.tsx#L283>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| c | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- c.title.toLowerCase().includes — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:283](<../../../../../../features/chat/conversation-history.tsx#L283>)
- c.title.toLowerCase — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:283](<../../../../../../features/chat/conversation-history.tsx#L283>)
- query.toLowerCase — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:283](<../../../../../../features/chat/conversation-history.tsx#L283>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-22e4ec87c2b4ee87"></a>

## ConversationHistory.&lt;anonymous@284:18&gt;

[features/chat/conversation-history.tsx:284](<../../../../../../features/chat/conversation-history.tsx#L284>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| c | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [conversationSourceLabel](<source-label.ts.md#s-af86551cff8d3283>) — [features/chat/conversation-history.tsx:307](<../../../../../../features/chat/conversation-history.tsx#L307>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- new Date(c.updatedAt).toLocaleString — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:308](<../../../../../../features/chat/conversation-history.tsx#L308>)
- Date — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:308](<../../../../../../features/chat/conversation-history.tsx#L308>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9662a6e18ad855ef"></a>

## ConversationHistory.&lt;anonymous@284:18&gt;.&lt;anonymous@299:28&gt;

[features/chat/conversation-history.tsx:299](<../../../../../../features/chat/conversation-history.tsx#L299>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory.&lt;anonymous@284:18&gt;](<conversation-history.tsx.md#s-22e4ec87c2b4ee87>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- chat.selectChat — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:300](<../../../../../../features/chat/conversation-history.tsx#L300>)
- setHistory — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:301](<../../../../../../features/chat/conversation-history.tsx#L301>)
- onCompose — declaration-without-runtime-body; [features/chat/conversation-history.tsx:302](<../../../../../../features/chat/conversation-history.tsx#L302>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-415b5fde40f92aaa"></a>

## ConversationHistory.&lt;anonymous@284:18&gt;.&lt;anonymous@314:28&gt;

[features/chat/conversation-history.tsx:314](<../../../../../../features/chat/conversation-history.tsx#L314>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory.&lt;anonymous@284:18&gt;](<conversation-history.tsx.md#s-22e4ec87c2b4ee87>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ConversationHistory.startRename](<conversation-history.tsx.md#s-d1853e5ba27fdfe7>) — [features/chat/conversation-history.tsx:314](<../../../../../../features/chat/conversation-history.tsx#L314>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f7dc29d82df57603"></a>

## ConversationHistory.&lt;anonymous@284:18&gt;.&lt;anonymous@321:28&gt;

[features/chat/conversation-history.tsx:321](<../../../../../../features/chat/conversation-history.tsx#L321>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory.&lt;anonymous@284:18&gt;](<conversation-history.tsx.md#s-22e4ec87c2b4ee87>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- confirm — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:323](<../../../../../../features/chat/conversation-history.tsx#L323>)
- chat.remove — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:328](<../../../../../../features/chat/conversation-history.tsx#L328>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d944b7c29125f3a2"></a>

## ConversationHistory.&lt;anonymous@341:19&gt;

[features/chat/conversation-history.tsx:341](<../../../../../../features/chat/conversation-history.tsx#L341>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| e | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- e.preventDefault — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:342](<../../../../../../features/chat/conversation-history.tsx#L342>)
- chat.cancelCreation — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:343](<../../../../../../features/chat/conversation-history.tsx#L343>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b5cba3f97a21fe21"></a>

## ConversationHistory.&lt;anonymous@355:22&gt;

[features/chat/conversation-history.tsx:355](<../../../../../../features/chat/conversation-history.tsx#L355>) · ArrowFunction · production · [Conversation presentation](<../../../../modules/portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<conversation-history.tsx.md#s-6d7ac1ac2fcf1950>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- chat.createChat("", creationId.current).then — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:356](<../../../../../../features/chat/conversation-history.tsx#L356>)
- chat.createChat — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:356](<../../../../../../features/chat/conversation-history.tsx#L356>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
