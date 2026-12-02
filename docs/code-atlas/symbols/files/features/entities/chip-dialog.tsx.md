# features/entities/chip-dialog.tsx: symbols

[Atlas](<../../../../README.md>) / [Entity UI](<../../../../modules/portal-entities.md>) / [features/entities/chip-dialog.tsx:1](<../../../../../../features/entities/chip-dialog.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/entities/chip-dialog.tsx](<chip-dialog.tsx.md#s-00212a27b668bd08>) (Module)
- [ChipDialog](<chip-dialog.tsx.md#s-89acd8e3c5e7622e>) (FunctionDeclaration)
- [ChipDialog.&lt;anonymous@32:11&gt;](<chip-dialog.tsx.md#s-f0238c4195623806>) (FunctionType)
- [ChipDialog.&lt;anonymous@34:12&gt;](<chip-dialog.tsx.md#s-f3e44602385723e0>) (FunctionType)
- [ChipDialog.openDialog](<chip-dialog.tsx.md#s-39379d398bd4a21d>) (FunctionExpression)
- [ChipDialog.openDialog.closeDialog](<chip-dialog.tsx.md#s-29c6c6e725468f91>) (FunctionExpression)
- [ChipDialog.closeDialog](<chip-dialog.tsx.md#s-a0de85547e4ffb27>) (FunctionDeclaration)
- [ChipDialog.handleSubmit](<chip-dialog.tsx.md#s-b9e45d6ee1c716ee>) (FunctionDeclaration)
- [ChipDialog.handleDialogCancel](<chip-dialog.tsx.md#s-670bcadc9156f6d3>) (FunctionDeclaration)
- [ChipDialog.clearError](<chip-dialog.tsx.md#s-8be96e49f7eef1ea>) (FunctionDeclaration)
- [ChipDialog.handleGenerateTags](<chip-dialog.tsx.md#s-e7101244b1168e73>) (FunctionDeclaration)
- [ChipDialog.handleGenerateTags.&lt;anonymous@141:81&gt;](<chip-dialog.tsx.md#s-692eeb17ef3d7d3f>) (ArrowFunction)
- [ChipDialog.handleTagsChange](<chip-dialog.tsx.md#s-74a87e3352646d4b>) (FunctionDeclaration)
- [ChipDialog.handleIconUpload](<chip-dialog.tsx.md#s-04e8536eb85b0a54>) (FunctionDeclaration)
- [ChipDialog.handleRemoveIcon](<chip-dialog.tsx.md#s-c0984912eb10515c>) (FunctionDeclaration)

<a id="s-00212a27b668bd08"></a>

## features/entities/chip-dialog.tsx

[features/entities/chip-dialog.tsx:1](<../../../../../../features/entities/chip-dialog.tsx#L1>) · Module · production · [Entity UI](<../../../../modules/portal-entities.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-89acd8e3c5e7622e"></a>

## ChipDialog

[features/entities/chip-dialog.tsx:24](<../../../../../../features/entities/chip-dialog.tsx#L24>) · FunctionDeclaration · production · [Entity UI](<../../../../modules/portal-entities.md>)

Stages a stable entity key, editable local tag suggestions, icon and color before confirmed creation/editing.

Purpose evidence: jsdoc.

Exported as: ChipDialog ([features/entities/chip-dialog.tsx:1](<../../../../../../features/entities/chip-dialog.tsx#L1>)).

Lexical owner: [features/entities/chip-dialog.tsx](<chip-dialog.tsx.md#s-00212a27b668bd08>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   chip,   onSave,   onClose, } | Readonly&lt;{ /** Existing Entity when editing; absent when the parent opens the create flow. */ chip?: WorldViewChip; /** Parent callback: WorldView routes this draft to its create or update action. */ onSave: (draft: ChipDraft) =&gt; void; /** Parent callback that closes the dialog without itself changing Entity data. */ onClose: () =&gt; void; }&gt; | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 13.

- useRef — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:37](<../../../../../../features/entities/chip-dialog.tsx#L37>)
- useRef — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:40](<../../../../../../features/entities/chip-dialog.tsx#L40>)
- useRef — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:43](<../../../../../../features/entities/chip-dialog.tsx#L43>)
- useRef — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:46](<../../../../../../features/entities/chip-dialog.tsx#L46>)
- useState — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:49](<../../../../../../features/entities/chip-dialog.tsx#L49>)
- useState — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:52](<../../../../../../features/entities/chip-dialog.tsx#L52>)
- useState — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:55](<../../../../../../features/entities/chip-dialog.tsx#L55>)
- useState — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:58](<../../../../../../features/entities/chip-dialog.tsx#L58>)
- 5 additional sites in [symbol-index.json](<../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f0238c4195623806"></a>

## ChipDialog.&lt;anonymous@32:11&gt;

[features/entities/chip-dialog.tsx:32](<../../../../../../features/entities/chip-dialog.tsx#L32>) · FunctionType · production · [Entity UI](<../../../../modules/portal-entities.md>)

Parent callback: WorldView routes this draft to its create or update action.

Purpose evidence: jsdoc.

Lexical owner: [ChipDialog](<chip-dialog.tsx.md#s-89acd8e3c5e7622e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| draft | ChipDraft | annotation | required |

Returns: void (annotation). Declaration only; no runtime body indexed.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f3e44602385723e0"></a>

## ChipDialog.&lt;anonymous@34:12&gt;

[features/entities/chip-dialog.tsx:34](<../../../../../../features/entities/chip-dialog.tsx#L34>) · FunctionType · production · [Entity UI](<../../../../modules/portal-entities.md>)

Parent callback that closes the dialog without itself changing Entity data.

Purpose evidence: jsdoc.

Lexical owner: [ChipDialog](<chip-dialog.tsx.md#s-89acd8e3c5e7622e>).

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

<a id="s-39379d398bd4a21d"></a>

## ChipDialog.openDialog

[features/entities/chip-dialog.tsx:70](<../../../../../../features/entities/chip-dialog.tsx#L70>) · FunctionExpression · production · [Entity UI](<../../../../modules/portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ChipDialog](<chip-dialog.tsx.md#s-89acd8e3c5e7622e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: () =&gt; void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- setEntityKey — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:73](<../../../../../../features/entities/chip-dialog.tsx#L73>)
- crypto.randomUUID — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:73](<../../../../../../features/entities/chip-dialog.tsx#L73>)
- dialog.showModal — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:74](<../../../../../../features/entities/chip-dialog.tsx#L74>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-29c6c6e725468f91"></a>

## ChipDialog.openDialog.closeDialog

[features/entities/chip-dialog.tsx:75](<../../../../../../features/entities/chip-dialog.tsx#L75>) · FunctionExpression · production · [Entity UI](<../../../../modules/portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ChipDialog.openDialog](<chip-dialog.tsx.md#s-39379d398bd4a21d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- dialog.close — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:77](<../../../../../../features/entities/chip-dialog.tsx#L77>)
- previous.focus — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:79](<../../../../../../features/entities/chip-dialog.tsx#L79>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a0de85547e4ffb27"></a>

## ChipDialog.closeDialog

[features/entities/chip-dialog.tsx:84](<../../../../../../features/entities/chip-dialog.tsx#L84>) · FunctionDeclaration · production · [Entity UI](<../../../../modules/portal-entities.md>)

Button action shared by Cancel and native dialog cancellation.

Purpose evidence: jsdoc.

Lexical owner: [ChipDialog](<chip-dialog.tsx.md#s-89acd8e3c5e7622e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [ChipDialog.handleSubmit](<chip-dialog.tsx.md#s-b9e45d6ee1c716ee>) — [features/entities/chip-dialog.tsx:113](<../../../../../../features/entities/chip-dialog.tsx#L113>)
- [ChipDialog.handleDialogCancel](<chip-dialog.tsx.md#s-670bcadc9156f6d3>) — [features/entities/chip-dialog.tsx:125](<../../../../../../features/entities/chip-dialog.tsx#L125>)

Unresolved / external call sites: 1.

- onClose — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:85](<../../../../../../features/entities/chip-dialog.tsx#L85>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b9e45d6ee1c716ee"></a>

## ChipDialog.handleSubmit

[features/entities/chip-dialog.tsx:89](<../../../../../../features/entities/chip-dialog.tsx#L89>) · FunctionDeclaration · production · [Entity UI](<../../../../modules/portal-entities.md>)

Submit action for Create Chip / Save Changes; passes the validated draft to the parent.

Purpose evidence: jsdoc.

Lexical owner: [ChipDialog](<chip-dialog.tsx.md#s-89acd8e3c5e7622e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | FormEvent&lt;HTMLFormElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [normalizeChipColor](<../worldview/chip-colors.ts.md#s-2ae81619dacf15f7>) — [features/entities/chip-dialog.tsx:102](<../../../../../../features/entities/chip-dialog.tsx#L102>)
- [parseChipTags](<../worldview/chips.ts.md#s-34509229cdfd5014>) — [features/entities/chip-dialog.tsx:111](<../../../../../../features/entities/chip-dialog.tsx#L111>)
- [ChipDialog.closeDialog](<chip-dialog.tsx.md#s-a0de85547e4ffb27>) — [features/entities/chip-dialog.tsx:113](<../../../../../../features/entities/chip-dialog.tsx#L113>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 13.

- event.preventDefault — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:90](<../../../../../../features/entities/chip-dialog.tsx#L90>)
- FormData — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:93](<../../../../../../features/entities/chip-dialog.tsx#L93>)
- String(data.get("name") ?? "").trim — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:94](<../../../../../../features/entities/chip-dialog.tsx#L94>)
- String — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:94](<../../../../../../features/entities/chip-dialog.tsx#L94>)
- data.get — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:94](<../../../../../../features/entities/chip-dialog.tsx#L94>)
- setError — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:96](<../../../../../../features/entities/chip-dialog.tsx#L96>)
- String — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:102](<../../../../../../features/entities/chip-dialog.tsx#L102>)
- data.get — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:102](<../../../../../../features/entities/chip-dialog.tsx#L102>)
- 5 additional sites in [symbol-index.json](<../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-670bcadc9156f6d3"></a>

## ChipDialog.handleDialogCancel

[features/entities/chip-dialog.tsx:123](<../../../../../../features/entities/chip-dialog.tsx#L123>) · FunctionDeclaration · production · [Entity UI](<../../../../modules/portal-entities.md>)

Handles native dialog cancellation so the parent owns closing it.

Purpose evidence: jsdoc.

Lexical owner: [ChipDialog](<chip-dialog.tsx.md#s-89acd8e3c5e7622e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | SyntheticEvent&lt;HTMLDialogElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [ChipDialog.closeDialog](<chip-dialog.tsx.md#s-a0de85547e4ffb27>) — [features/entities/chip-dialog.tsx:125](<../../../../../../features/entities/chip-dialog.tsx#L125>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- event.preventDefault — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:124](<../../../../../../features/entities/chip-dialog.tsx#L124>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8be96e49f7eef1ea"></a>

## ChipDialog.clearError

[features/entities/chip-dialog.tsx:129](<../../../../../../features/entities/chip-dialog.tsx#L129>) · FunctionDeclaration · production · [Entity UI](<../../../../modules/portal-entities.md>)

Clears a displayed validation error when the user edits the form.

Purpose evidence: jsdoc.

Lexical owner: [ChipDialog](<chip-dialog.tsx.md#s-89acd8e3c5e7622e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setError — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:130](<../../../../../../features/entities/chip-dialog.tsx#L130>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e7101244b1168e73"></a>

## ChipDialog.handleGenerateTags

[features/entities/chip-dialog.tsx:134](<../../../../../../features/entities/chip-dialog.tsx#L134>) · FunctionDeclaration · production · [Entity UI](<../../../../modules/portal-entities.md>)

Generate tags button: updates the editable Tags field from form values and assigned filenames.

Purpose evidence: jsdoc.

Lexical owner: [ChipDialog](<chip-dialog.tsx.md#s-89acd8e3c5e7622e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | MouseEvent&lt;HTMLButtonElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [parseChipTags](<../worldview/chips.ts.md#s-34509229cdfd5014>) — [features/entities/chip-dialog.tsx:136](<../../../../../../features/entities/chip-dialog.tsx#L136>)
- [suggestChipTags](<../worldview/chips.ts.md#s-a72caab4e76458bd>) — [features/entities/chip-dialog.tsx:137](<../../../../../../features/entities/chip-dialog.tsx#L137>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 9.

- FormData — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:135](<../../../../../../features/entities/chip-dialog.tsx#L135>)
- String — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:138](<../../../../../../features/entities/chip-dialog.tsx#L138>)
- data.get — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:138](<../../../../../../features/entities/chip-dialog.tsx#L138>)
- String — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:139](<../../../../../../features/entities/chip-dialog.tsx#L139>)
- data.get — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:139](<../../../../../../features/entities/chip-dialog.tsx#L139>)
- chip?.sources?.map — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:140](<../../../../../../features/entities/chip-dialog.tsx#L140>)
- setTags — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:147](<../../../../../../features/entities/chip-dialog.tsx#L147>)
- next.join — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:147](<../../../../../../features/entities/chip-dialog.tsx#L147>)
- 1 additional sites in [symbol-index.json](<../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-692eeb17ef3d7d3f"></a>

## ChipDialog.handleGenerateTags.&lt;anonymous@141:81&gt;

[features/entities/chip-dialog.tsx:141](<../../../../../../features/entities/chip-dialog.tsx#L141>) · ArrowFunction · production · [Entity UI](<../../../../modules/portal-entities.md>)

Uses assigned filename metadata without loading source contents.

Purpose evidence: jsdoc.

Lexical owner: [ChipDialog.handleGenerateTags](<chip-dialog.tsx.md#s-e7101244b1168e73>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| source | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-74a87e3352646d4b"></a>

## ChipDialog.handleTagsChange

[features/entities/chip-dialog.tsx:157](<../../../../../../features/entities/chip-dialog.tsx#L157>) · FunctionDeclaration · production · [Entity UI](<../../../../modules/portal-entities.md>)

Tags input: stores manual edits and clears the previous suggestion status.

Purpose evidence: jsdoc.

Lexical owner: [ChipDialog](<chip-dialog.tsx.md#s-89acd8e3c5e7622e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | ChangeEvent&lt;HTMLInputElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- setTags — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:158](<../../../../../../features/entities/chip-dialog.tsx#L158>)
- setGenerationStatus — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:159](<../../../../../../features/entities/chip-dialog.tsx#L159>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-04e8536eb85b0a54"></a>

## ChipDialog.handleIconUpload

[features/entities/chip-dialog.tsx:163](<../../../../../../features/entities/chip-dialog.tsx#L163>) · FunctionDeclaration · production · [Entity UI](<../../../../modules/portal-entities.md>)

Upload icon input: decodes locally and ignores results from stale or canceled reads.

Purpose evidence: jsdoc.

Lexical owner: [ChipDialog](<chip-dialog.tsx.md#s-89acd8e3c5e7622e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | ChangeEvent&lt;HTMLInputElement&gt; | annotation | required |

Returns: Promise&lt;void&gt; (annotation). Implementation present.

**Calls (statically resolved):**

- [readChipIcon](<chip-icon.ts.md#s-08a72166f73c1f0b>) — [features/entities/chip-dialog.tsx:173](<../../../../../../features/entities/chip-dialog.tsx#L173>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- setReadingImage — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:170](<../../../../../../features/entities/chip-dialog.tsx#L170>)
- setError — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:171](<../../../../../../features/entities/chip-dialog.tsx#L171>)
- setIconImage — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:174](<../../../../../../features/entities/chip-dialog.tsx#L174>)
- setError — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:177](<../../../../../../features/entities/chip-dialog.tsx#L177>)
- setReadingImage — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:181](<../../../../../../features/entities/chip-dialog.tsx#L181>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c0984912eb10515c"></a>

## ChipDialog.handleRemoveIcon

[features/entities/chip-dialog.tsx:186](<../../../../../../features/entities/chip-dialog.tsx#L186>) · FunctionDeclaration · production · [Entity UI](<../../../../modules/portal-entities.md>)

Remove image button: clears preview and input so the same file can be selected again.

Purpose evidence: jsdoc.

Lexical owner: [ChipDialog](<chip-dialog.tsx.md#s-89acd8e3c5e7622e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- setReadingImage — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:188](<../../../../../../features/entities/chip-dialog.tsx#L188>)
- setIconImage — external-or-dynamic-dispatch; [features/entities/chip-dialog.tsx:189](<../../../../../../features/entities/chip-dialog.tsx#L189>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
