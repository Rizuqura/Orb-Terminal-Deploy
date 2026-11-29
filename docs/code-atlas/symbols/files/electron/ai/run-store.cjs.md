# electron/ai/run-store.cjs: symbols

[Atlas](<../../../../README.md>) / [Retained AI runtime](<../../../../modules/ai-runtime.md>) / [electron/ai/run-store.cjs:1](<../../../../../../electron/ai/run-store.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/ai/run-store.cjs](<run-store.cjs.md#s-bb384cdf10526916>) (Module)
- [RUN_SCHEMA_VERSION](<run-store.cjs.md#s-599e0cebcb8b181e>) (VariableDeclaration)
- [runsDirectory](<run-store.cjs.md#s-690bb4b0ae786720>) (ArrowFunction)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) (FunctionDeclaration)
- [validateError](<run-store.cjs.md#s-e6b14c2b196d5574>) (FunctionDeclaration)
- [validateSource](<run-store.cjs.md#s-68ee11c53d343d45>) (FunctionDeclaration)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) (FunctionDeclaration)
- [validateRunRecord.&lt;anonymous@102:45&gt;](<run-store.cjs.md#s-e733f47499a1357d>) (ArrowFunction)
- [validateRunRecord.&lt;anonymous@192:7&gt;](<run-store.cjs.md#s-7b83c881bb4fcd4d>) (ArrowFunction)
- [validateRunRecord.&lt;anonymous@225:9&gt;](<run-store.cjs.md#s-c576e7c42b04d343>) (ArrowFunction)
- [validateRunRecord.&lt;anonymous@265:50&gt;](<run-store.cjs.md#s-7a529b2ed663a222>) (ArrowFunction)
- [validateRunRecord.&lt;anonymous@268:56&gt;](<run-store.cjs.md#s-6906e998eda25deb>) (ArrowFunction)
- [runPath](<run-store.cjs.md#s-120ed983b156fc87>) (FunctionDeclaration)
- [createModelRun](<run-store.cjs.md#s-a3b34d1f7c7ffa08>) (FunctionDeclaration)
- [createModelRun.&lt;anonymous@324:51&gt;](<run-store.cjs.md#s-e1d7a6fcf7f884f3>) (ArrowFunction)
- [readModelRun](<run-store.cjs.md#s-75a890877dc85513>) (FunctionDeclaration)
- [listModelRuns](<run-store.cjs.md#s-a86530240ff2b311>) (FunctionDeclaration)
- [listModelRuns.&lt;anonymous@363:13&gt;](<run-store.cjs.md#s-a535d0c96def1be8>) (ArrowFunction)
- [listModelRuns.&lt;anonymous@364:11&gt;](<run-store.cjs.md#s-3ae9c1243bb9f85a>) (ArrowFunction)
- [listModelRuns.&lt;anonymous@367:5&gt;](<run-store.cjs.md#s-f97a6cc6a3487ecc>) (ArrowFunction)

<a id="s-bb384cdf10526916"></a>

## electron/ai/run-store.cjs

[electron/ai/run-store.cjs:1](<../../../../../../electron/ai/run-store.cjs#L1>) · Module · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 7.

- require — module-loader; [electron/ai/run-store.cjs:1](<../../../../../../electron/ai/run-store.cjs#L1>)
- require — module-loader; [electron/ai/run-store.cjs:2](<../../../../../../electron/ai/run-store.cjs#L2>)
- require — module-loader; [electron/ai/run-store.cjs:3](<../../../../../../electron/ai/run-store.cjs#L3>)
- require — module-loader; [electron/ai/run-store.cjs:4](<../../../../../../electron/ai/run-store.cjs#L4>)
- require — module-loader; [electron/ai/run-store.cjs:5](<../../../../../../electron/ai/run-store.cjs#L5>)
- require — module-loader; [electron/ai/run-store.cjs:6](<../../../../../../electron/ai/run-store.cjs#L6>)
- require — module-loader; [electron/ai/run-store.cjs:7](<../../../../../../electron/ai/run-store.cjs#L7>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-599e0cebcb8b181e"></a>

## RUN_SCHEMA_VERSION

[electron/ai/run-store.cjs:9](<../../../../../../electron/ai/run-store.cjs#L9>) · VariableDeclaration · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: RUN_SCHEMA_VERSION ([electron/ai/run-store.cjs:1](<../../../../../../electron/ai/run-store.cjs#L1>)).

Lexical owner: [electron/ai/run-store.cjs](<run-store.cjs.md#s-bb384cdf10526916>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-690bb4b0ae786720"></a>

## runsDirectory

[electron/ai/run-store.cjs:13](<../../../../../../electron/ai/run-store.cjs#L13>) · ArrowFunction · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/run-store.cjs](<run-store.cjs.md#s-bb384cdf10526916>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [runPath](<run-store.cjs.md#s-120ed983b156fc87>) — [electron/ai/run-store.cjs:281](<../../../../../../electron/ai/run-store.cjs#L281>)
- [createModelRun](<run-store.cjs.md#s-a3b34d1f7c7ffa08>) — [electron/ai/run-store.cjs:286](<../../../../../../electron/ai/run-store.cjs#L286>)
- [readModelRun](<run-store.cjs.md#s-75a890877dc85513>) — [electron/ai/run-store.cjs:330](<../../../../../../electron/ai/run-store.cjs#L330>)
- [listModelRuns](<run-store.cjs.md#s-a86530240ff2b311>) — [electron/ai/run-store.cjs:354](<../../../../../../electron/ai/run-store.cjs#L354>)

Unresolved / external call sites: 2.

- path.join — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:14](<../../../../../../electron/ai/run-store.cjs#L14>)
- path.resolve — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:14](<../../../../../../electron/ai/run-store.cjs#L14>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-036013bb7de226bd"></a>

## invalidRecord

[electron/ai/run-store.cjs:16](<../../../../../../electron/ai/run-store.cjs#L16>) · FunctionDeclaration · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/run-store.cjs](<run-store.cjs.md#s-bb384cdf10526916>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| message | any | compiler-inferred | required |
| details | {} | compiler-inferred | optional, default present |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ModelRuntimeError.constructor](<../shared/runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/run-store.cjs:17](<../../../../../../electron/ai/run-store.cjs#L17>)

**Called by (statically resolved):**

- [validateError](<run-store.cjs.md#s-e6b14c2b196d5574>) — [electron/ai/run-store.cjs:36](<../../../../../../electron/ai/run-store.cjs#L36>)
- [validateSource](<run-store.cjs.md#s-68ee11c53d343d45>) — [electron/ai/run-store.cjs:46](<../../../../../../electron/ai/run-store.cjs#L46>)
- [validateSource](<run-store.cjs.md#s-68ee11c53d343d45>) — [electron/ai/run-store.cjs:49](<../../../../../../electron/ai/run-store.cjs#L49>)
- [validateSource](<run-store.cjs.md#s-68ee11c53d343d45>) — [electron/ai/run-store.cjs:59](<../../../../../../electron/ai/run-store.cjs#L59>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:73](<../../../../../../electron/ai/run-store.cjs#L73>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:104](<../../../../../../electron/ai/run-store.cjs#L104>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:131](<../../../../../../electron/ai/run-store.cjs#L131>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:137](<../../../../../../electron/ai/run-store.cjs#L137>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:146](<../../../../../../electron/ai/run-store.cjs#L146>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:148](<../../../../../../electron/ai/run-store.cjs#L148>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:156](<../../../../../../electron/ai/run-store.cjs#L156>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:164](<../../../../../../electron/ai/run-store.cjs#L164>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:166](<../../../../../../electron/ai/run-store.cjs#L166>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:173](<../../../../../../electron/ai/run-store.cjs#L173>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:175](<../../../../../../electron/ai/run-store.cjs#L175>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:180](<../../../../../../electron/ai/run-store.cjs#L180>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:195](<../../../../../../electron/ai/run-store.cjs#L195>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:197](<../../../../../../electron/ai/run-store.cjs#L197>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:210](<../../../../../../electron/ai/run-store.cjs#L210>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:217](<../../../../../../electron/ai/run-store.cjs#L217>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:231](<../../../../../../electron/ai/run-store.cjs#L231>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:237](<../../../../../../electron/ai/run-store.cjs#L237>)
- [runPath](<run-store.cjs.md#s-120ed983b156fc87>) — [electron/ai/run-store.cjs:280](<../../../../../../electron/ai/run-store.cjs#L280>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-e6b14c2b196d5574"></a>

## validateError

[electron/ai/run-store.cjs:24](<../../../../../../electron/ai/run-store.cjs#L24>) · FunctionDeclaration · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/run-store.cjs](<run-store.cjs.md#s-bb384cdf10526916>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: { code: any; message: any; details: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:36](<../../../../../../electron/ai/run-store.cjs#L36>)

**Called by (statically resolved):**

- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:274](<../../../../../../electron/ai/run-store.cjs#L274>)

Unresolved / external call sites: 3.

- Array.isArray — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:29](<../../../../../../electron/ai/run-store.cjs#L29>)
- Array.isArray — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:34](<../../../../../../electron/ai/run-store.cjs#L34>)
- structuredClone — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:40](<../../../../../../electron/ai/run-store.cjs#L40>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-68ee11c53d343d45"></a>

## validateSource

[electron/ai/run-store.cjs:44](<../../../../../../electron/ai/run-store.cjs#L44>) · FunctionDeclaration · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/run-store.cjs](<run-store.cjs.md#s-bb384cdf10526916>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |
| field | any | compiler-inferred | required |
| allowMissingHash | boolean | compiler-inferred | optional, default present |

Returns: { sourceId: any; relativePath: any; contentHash: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:46](<../../../../../../electron/ai/run-store.cjs#L46>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:49](<../../../../../../electron/ai/run-store.cjs#L49>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:59](<../../../../../../electron/ai/run-store.cjs#L59>)

**Called by (statically resolved):**

- [validateRunRecord.&lt;anonymous@265:50&gt;](<run-store.cjs.md#s-7a529b2ed663a222>) — [electron/ai/run-store.cjs:266](<../../../../../../electron/ai/run-store.cjs#L266>)
- [validateRunRecord.&lt;anonymous@268:56&gt;](<run-store.cjs.md#s-6906e998eda25deb>) — [electron/ai/run-store.cjs:269](<../../../../../../electron/ai/run-store.cjs#L269>)

Unresolved / external call sites: 3.

- Array.isArray — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:45](<../../../../../../electron/ai/run-store.cjs#L45>)
- CONTENT_HASH_PATTERN.test — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:53](<../../../../../../electron/ai/run-store.cjs#L53>)
- CONTENT_HASH_PATTERN.test — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:57](<../../../../../../electron/ai/run-store.cjs#L57>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-bbbf0871f6631831"></a>

## validateRunRecord

[electron/ai/run-store.cjs:67](<../../../../../../electron/ai/run-store.cjs#L67>) · FunctionDeclaration · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: validateRunRecord ([electron/ai/run-store.cjs:1](<../../../../../../electron/ai/run-store.cjs#L1>)).

Lexical owner: [electron/ai/run-store.cjs](<run-store.cjs.md#s-bb384cdf10526916>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [validateExperimentalRun](<llm-front-office/conversation-manager.cjs.md#s-ffc7705100d0fefb>) — [electron/ai/run-store.cjs:69](<../../../../../../electron/ai/run-store.cjs#L69>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:73](<../../../../../../electron/ai/run-store.cjs#L73>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:104](<../../../../../../electron/ai/run-store.cjs#L104>)
- [validateContextIdentity](<context-identity.cjs.md#s-074b8d05ecfc17f5>) — [electron/ai/run-store.cjs:116](<../../../../../../electron/ai/run-store.cjs#L116>)
- [validateStandaloneIdentity](<context-identity.cjs.md#s-44cfdee56f13e54c>) — [electron/ai/run-store.cjs:118](<../../../../../../electron/ai/run-store.cjs#L118>)
- [validateContextIdentity](<context-identity.cjs.md#s-074b8d05ecfc17f5>) — [electron/ai/run-store.cjs:122](<../../../../../../electron/ai/run-store.cjs#L122>)
- [validateSettings](<model-registry.cjs.md#s-f1f9d1092d51054a>) — [electron/ai/run-store.cjs:123](<../../../../../../electron/ai/run-store.cjs#L123>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:131](<../../../../../../electron/ai/run-store.cjs#L131>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:137](<../../../../../../electron/ai/run-store.cjs#L137>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:146](<../../../../../../electron/ai/run-store.cjs#L146>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:148](<../../../../../../electron/ai/run-store.cjs#L148>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:156](<../../../../../../electron/ai/run-store.cjs#L156>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:164](<../../../../../../electron/ai/run-store.cjs#L164>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:166](<../../../../../../electron/ai/run-store.cjs#L166>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:173](<../../../../../../electron/ai/run-store.cjs#L173>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:175](<../../../../../../electron/ai/run-store.cjs#L175>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:180](<../../../../../../electron/ai/run-store.cjs#L180>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:195](<../../../../../../electron/ai/run-store.cjs#L195>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:197](<../../../../../../electron/ai/run-store.cjs#L197>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:210](<../../../../../../electron/ai/run-store.cjs#L210>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:217](<../../../../../../electron/ai/run-store.cjs#L217>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:231](<../../../../../../electron/ai/run-store.cjs#L231>)
- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:237](<../../../../../../electron/ai/run-store.cjs#L237>)
- [validateError](<run-store.cjs.md#s-e6b14c2b196d5574>) — [electron/ai/run-store.cjs:274](<../../../../../../electron/ai/run-store.cjs#L274>)

**Called by (statically resolved):**

- [readCompletedRun](<research-knowledge.cjs.md#s-ff24b848b76d8433>) — [electron/ai/research-knowledge.cjs:24](<../../../../../../electron/ai/research-knowledge.cjs#L24>)
- [createModelRun](<run-store.cjs.md#s-a3b34d1f7c7ffa08>) — [electron/ai/run-store.cjs:285](<../../../../../../electron/ai/run-store.cjs#L285>)
- [readModelRun](<run-store.cjs.md#s-75a890877dc85513>) — [electron/ai/run-store.cjs:332](<../../../../../../electron/ai/run-store.cjs#L332>)
- [&lt;anonymous@139:55&gt;.&lt;anonymous@141:5&gt;](<run-store.test.cjs.md#s-19801996160e59bd>) — [electron/ai/run-store.test.cjs:142](<../../../../../../electron/ai/run-store.test.cjs#L142>)
- [&lt;anonymous@139:55&gt;.&lt;anonymous@146:5&gt;](<run-store.test.cjs.md#s-9dd78cd21486ead2>) — [electron/ai/run-store.test.cjs:146](<../../../../../../electron/ai/run-store.test.cjs#L146>)
- [&lt;anonymous@139:55&gt;](<run-store.test.cjs.md#s-f63e55db0e0beef0>) — [electron/ai/run-store.test.cjs:149](<../../../../../../electron/ai/run-store.test.cjs#L149>)

Unresolved / external call sites: 33.

- require — module-loader; [electron/ai/run-store.cjs:69](<../../../../../../electron/ai/run-store.cjs#L69>)
- Array.isArray — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:72](<../../../../../../electron/ai/run-store.cjs#L72>)
- Set — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:74](<../../../../../../electron/ai/run-store.cjs#L74>)
- Object.keys(value).filter — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:102](<../../../../../../electron/ai/run-store.cjs#L102>)
- Object.keys — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:102](<../../../../../../electron/ai/run-store.cjs#L102>)
- Error — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:114](<../../../../../../electron/ai/run-store.cjs#L114>)
- require — module-loader; [electron/ai/run-store.cjs:118](<../../../../../../electron/ai/run-store.cjs#L118>)
- Array.isArray — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:127](<../../../../../../electron/ai/run-store.cjs#L127>)
- 25 additional sites in [symbol-index.json](<../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:142](<../../../../../../electron/ai/run-store.test.cjs#L142>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:146](<../../../../../../electron/ai/run-store.test.cjs#L146>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:149](<../../../../../../electron/ai/run-store.test.cjs#L149>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-e733f47499a1357d"></a>

## validateRunRecord.&lt;anonymous@102:45&gt;

[electron/ai/run-store.cjs:102](<../../../../../../electron/ai/run-store.cjs#L102>) · ArrowFunction · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| field | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- allowed.has — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:102](<../../../../../../electron/ai/run-store.cjs#L102>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-7b83c881bb4fcd4d"></a>

## validateRunRecord.&lt;anonymous@192:7&gt;

[electron/ai/run-store.cjs:192](<../../../../../../electron/ai/run-store.cjs#L192>) · ArrowFunction · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>).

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

- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-c576e7c42b04d343"></a>

## validateRunRecord.&lt;anonymous@225:9&gt;

[electron/ai/run-store.cjs:225](<../../../../../../electron/ai/run-store.cjs#L225>) · ArrowFunction · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| field | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- &#91;"promptTokens", "completionTokens", "totalDurationNs"&#93;.includes — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:226](<../../../../../../electron/ai/run-store.cjs#L226>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-7a529b2ed663a222"></a>

## validateRunRecord.&lt;anonymous@265:50&gt;

[electron/ai/run-store.cjs:265](<../../../../../../electron/ai/run-store.cjs#L265>) · ArrowFunction · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| source | any | compiler-inferred | required |

Returns: { sourceId: any; relativePath: any; contentHash: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [validateSource](<run-store.cjs.md#s-68ee11c53d343d45>) — [electron/ai/run-store.cjs:266](<../../../../../../electron/ai/run-store.cjs#L266>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-6906e998eda25deb"></a>

## validateRunRecord.&lt;anonymous@268:56&gt;

[electron/ai/run-store.cjs:268](<../../../../../../electron/ai/run-store.cjs#L268>) · ArrowFunction · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| source | any | compiler-inferred | required |

Returns: { sourceId: any; relativePath: any; contentHash: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [validateSource](<run-store.cjs.md#s-68ee11c53d343d45>) — [electron/ai/run-store.cjs:269](<../../../../../../electron/ai/run-store.cjs#L269>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-120ed983b156fc87"></a>

## runPath

[electron/ai/run-store.cjs:278](<../../../../../../electron/ai/run-store.cjs#L278>) · FunctionDeclaration · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/run-store.cjs](<run-store.cjs.md#s-bb384cdf10526916>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| runId | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invalidRecord](<run-store.cjs.md#s-036013bb7de226bd>) — [electron/ai/run-store.cjs:280](<../../../../../../electron/ai/run-store.cjs#L280>)
- [runsDirectory](<run-store.cjs.md#s-690bb4b0ae786720>) — [electron/ai/run-store.cjs:281](<../../../../../../electron/ai/run-store.cjs#L281>)

**Called by (statically resolved):**

- [createModelRun](<run-store.cjs.md#s-a3b34d1f7c7ffa08>) — [electron/ai/run-store.cjs:288](<../../../../../../electron/ai/run-store.cjs#L288>)
- [readModelRun](<run-store.cjs.md#s-75a890877dc85513>) — [electron/ai/run-store.cjs:331](<../../../../../../electron/ai/run-store.cjs#L331>)
- [readModelRun](<run-store.cjs.md#s-75a890877dc85513>) — [electron/ai/run-store.cjs:333](<../../../../../../electron/ai/run-store.cjs#L333>)

Unresolved / external call sites: 2.

- RUN_ID_PATTERN.test — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:279](<../../../../../../electron/ai/run-store.cjs#L279>)
- path.join — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:281](<../../../../../../electron/ai/run-store.cjs#L281>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-a3b34d1f7c7ffa08"></a>

## createModelRun

[electron/ai/run-store.cjs:284](<../../../../../../electron/ai/run-store.cjs#L284>) · FunctionDeclaration · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: createModelRun ([electron/ai/run-store.cjs:1](<../../../../../../electron/ai/run-store.cjs#L1>)).

Lexical owner: [electron/ai/run-store.cjs](<run-store.cjs.md#s-bb384cdf10526916>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| rawRecord | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:285](<../../../../../../electron/ai/run-store.cjs#L285>)
- [runsDirectory](<run-store.cjs.md#s-690bb4b0ae786720>) — [electron/ai/run-store.cjs:286](<../../../../../../electron/ai/run-store.cjs#L286>)
- [safeDirectory](<../core/persistence/json-store.cjs.md#s-429fa54bc1a890a0>) — [electron/ai/run-store.cjs:287](<../../../../../../electron/ai/run-store.cjs#L287>)
- [runPath](<run-store.cjs.md#s-120ed983b156fc87>) — [electron/ai/run-store.cjs:288](<../../../../../../electron/ai/run-store.cjs#L288>)
- [ModelRuntimeError.constructor](<../shared/runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/run-store.cjs:305](<../../../../../../electron/ai/run-store.cjs#L305>)
- [ModelRuntimeError.constructor](<../shared/runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/run-store.cjs:315](<../../../../../../electron/ai/run-store.cjs#L315>)

**Called by (statically resolved):**

- [FrontOfficeService.run](<llm-front-office/service.cjs.md#s-35fb4862e76d752b>) — [electron/ai/llm-front-office/service.cjs:556](<../../../../../../electron/ai/llm-front-office/service.cjs#L556>)
- [FrontOfficeService.run](<llm-front-office/service.cjs.md#s-35fb4862e76d752b>) — [electron/ai/llm-front-office/service.cjs:672](<../../../../../../electron/ai/llm-front-office/service.cjs#L672>)
- [&lt;anonymous@67:90&gt;.&lt;anonymous@68:19&gt;](<run-store.test.cjs.md#s-5d6ef5752ae8c7f2>) — [electron/ai/run-store.test.cjs:77](<../../../../../../electron/ai/run-store.test.cjs#L77>)
- [&lt;anonymous@67:90&gt;.&lt;anonymous@68:19&gt;](<run-store.test.cjs.md#s-5d6ef5752ae8c7f2>) — [electron/ai/run-store.test.cjs:78](<../../../../../../electron/ai/run-store.test.cjs#L78>)
- [&lt;anonymous@105:78&gt;.&lt;anonymous@106:19&gt;](<run-store.test.cjs.md#s-f7325814822f8385>) — [electron/ai/run-store.test.cjs:110](<../../../../../../electron/ai/run-store.test.cjs#L110>)
- [&lt;anonymous@105:78&gt;.&lt;anonymous@106:19&gt;](<run-store.test.cjs.md#s-f7325814822f8385>) — [electron/ai/run-store.test.cjs:111](<../../../../../../electron/ai/run-store.test.cjs#L111>)
- [&lt;anonymous@105:78&gt;.&lt;anonymous@106:19&gt;.&lt;anonymous@129:7&gt;](<run-store.test.cjs.md#s-ba1006fcffa13769>) — [electron/ai/run-store.test.cjs:129](<../../../../../../electron/ai/run-store.test.cjs#L129>)
- [main.recordRun](<../../scripts/m72-live-proof.cjs.md#s-13d5c2894751c7b3>) — [scripts/m72-live-proof.cjs:35](<../../../../../../scripts/m72-live-proof.cjs#L35>)

Unresolved / external call sites: 12.

- path.join — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:289](<../../../../../../electron/ai/run-store.cjs#L289>)
- crypto.randomUUID — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:291](<../../../../../../electron/ai/run-store.cjs#L291>)
- fs.open — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:294](<../../../../../../electron/ai/run-store.cjs#L294>)
- file.writeFile — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:296](<../../../../../../electron/ai/run-store.cjs#L296>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:296](<../../../../../../electron/ai/run-store.cjs#L296>)
- file.sync — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:297](<../../../../../../electron/ai/run-store.cjs#L297>)
- file.close — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:299](<../../../../../../electron/ai/run-store.cjs#L299>)
- fs.link — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:302](<../../../../../../electron/ai/run-store.cjs#L302>)
- 4 additional sites in [symbol-index.json](<../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:77](<../../../../../../electron/ai/run-store.test.cjs#L77>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:78](<../../../../../../electron/ai/run-store.test.cjs#L78>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:110](<../../../../../../electron/ai/run-store.test.cjs#L110>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:111](<../../../../../../electron/ai/run-store.test.cjs#L111>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:129](<../../../../../../electron/ai/run-store.test.cjs#L129>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-e1d7a6fcf7f884f3"></a>

## createModelRun.&lt;anonymous@324:51&gt;

[electron/ai/run-store.cjs:324](<../../../../../../electron/ai/run-store.cjs#L324>) · ArrowFunction · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [createModelRun](<run-store.cjs.md#s-a3b34d1f7c7ffa08>).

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

- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-75a890877dc85513"></a>

## readModelRun

[electron/ai/run-store.cjs:328](<../../../../../../electron/ai/run-store.cjs#L328>) · FunctionDeclaration · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: readModelRun ([electron/ai/run-store.cjs:1](<../../../../../../electron/ai/run-store.cjs#L1>)).

Lexical owner: [electron/ai/run-store.cjs](<run-store.cjs.md#s-bb384cdf10526916>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| runId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [safeDirectory](<../core/persistence/json-store.cjs.md#s-429fa54bc1a890a0>) — [electron/ai/run-store.cjs:330](<../../../../../../electron/ai/run-store.cjs#L330>)
- [runsDirectory](<run-store.cjs.md#s-690bb4b0ae786720>) — [electron/ai/run-store.cjs:330](<../../../../../../electron/ai/run-store.cjs#L330>)
- [rejectSymlink](<../core/persistence/json-store.cjs.md#s-aaddc8aab5c0d073>) — [electron/ai/run-store.cjs:331](<../../../../../../electron/ai/run-store.cjs#L331>)
- [runPath](<run-store.cjs.md#s-120ed983b156fc87>) — [electron/ai/run-store.cjs:331](<../../../../../../electron/ai/run-store.cjs#L331>)
- [validateRunRecord](<run-store.cjs.md#s-bbbf0871f6631831>) — [electron/ai/run-store.cjs:332](<../../../../../../electron/ai/run-store.cjs#L332>)
- [runPath](<run-store.cjs.md#s-120ed983b156fc87>) — [electron/ai/run-store.cjs:333](<../../../../../../electron/ai/run-store.cjs#L333>)
- [ModelRuntimeError.constructor](<../shared/runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/run-store.cjs:338](<../../../../../../electron/ai/run-store.cjs#L338>)
- [ModelRuntimeError.constructor](<../shared/runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/run-store.cjs:343](<../../../../../../electron/ai/run-store.cjs#L343>)

**Called by (statically resolved):**

- [ChatService.store.&lt;anonymous@38:24&gt;.&lt;anonymous@39:51&gt;](<chat/chat-service.cjs.md#s-0e2f5a89fe0c69df>) — [electron/ai/chat/chat-service.cjs:40](<../../../../../../electron/ai/chat/chat-service.cjs#L40>)
- [&lt;anonymous@773:94&gt;](<front-office-engine.test.cjs.md#s-2fe8ae6b7ced9636>) — [electron/ai/front-office-engine.test.cjs:787](<../../../../../../electron/ai/front-office-engine.test.cjs#L787>)
- [&lt;anonymous@954:91&gt;](<front-office-engine.test.cjs.md#s-96048672659a98cc>) — [electron/ai/front-office-engine.test.cjs:968](<../../../../../../electron/ai/front-office-engine.test.cjs#L968>)
- [FrontOfficeService.run](<llm-front-office/service.cjs.md#s-35fb4862e76d752b>) — [electron/ai/llm-front-office/service.cjs:382](<../../../../../../electron/ai/llm-front-office/service.cjs#L382>)
- [listModelRuns](<run-store.cjs.md#s-a86530240ff2b311>) — [electron/ai/run-store.cjs:365](<../../../../../../electron/ai/run-store.cjs#L365>)
- [&lt;anonymous@67:90&gt;.&lt;anonymous@68:19&gt;](<run-store.test.cjs.md#s-5d6ef5752ae8c7f2>) — [electron/ai/run-store.test.cjs:79](<../../../../../../electron/ai/run-store.test.cjs#L79>)
- [&lt;anonymous@105:78&gt;.&lt;anonymous@106:19&gt;](<run-store.test.cjs.md#s-f7325814822f8385>) — [electron/ai/run-store.test.cjs:125](<../../../../../../electron/ai/run-store.test.cjs#L125>)
- [&lt;anonymous@105:78&gt;.&lt;anonymous@106:19&gt;](<run-store.test.cjs.md#s-f7325814822f8385>) — [electron/ai/run-store.test.cjs:133](<../../../../../../electron/ai/run-store.test.cjs#L133>)
- [&lt;anonymous@164:68&gt;.&lt;anonymous@165:19&gt;.&lt;anonymous@167:7&gt;](<run-store.test.cjs.md#s-20da3b7d604efe75>) — [electron/ai/run-store.test.cjs:167](<../../../../../../electron/ai/run-store.test.cjs#L167>)
- [&lt;anonymous@164:68&gt;.&lt;anonymous@165:19&gt;.&lt;anonymous@174:7&gt;](<run-store.test.cjs.md#s-31f7b00bcde66e5b>) — [electron/ai/run-store.test.cjs:174](<../../../../../../electron/ai/run-store.test.cjs#L174>)
- [main](<../../scripts/acceptance/electron-runtime-kernel-smoke.cjs.md#s-9fe00ff0bf6fc15c>) — [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>)
- [main](<../../scripts/nvidia-agent-live.cjs.md#s-8cf215b42662a709>) — [scripts/nvidia-agent-live.cjs:125](<../../../../../../scripts/nvidia-agent-live.cjs#L125>)

Unresolved / external call sites: 2.

- JSON.parse — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:333](<../../../../../../electron/ai/run-store.cjs#L333>)
- fs.readFile — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:333](<../../../../../../electron/ai/run-store.cjs#L333>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:787](<../../../../../../electron/ai/front-office-engine.test.cjs#L787>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:968](<../../../../../../electron/ai/front-office-engine.test.cjs#L968>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:79](<../../../../../../electron/ai/run-store.test.cjs#L79>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:125](<../../../../../../electron/ai/run-store.test.cjs#L125>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:133](<../../../../../../electron/ai/run-store.test.cjs#L133>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:167](<../../../../../../electron/ai/run-store.test.cjs#L167>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:174](<../../../../../../electron/ai/run-store.test.cjs#L174>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-a86530240ff2b311"></a>

## listModelRuns

[electron/ai/run-store.cjs:351](<../../../../../../electron/ai/run-store.cjs#L351>) · FunctionDeclaration · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: listModelRuns ([electron/ai/run-store.cjs:1](<../../../../../../electron/ai/run-store.cjs#L1>)).

Lexical owner: [electron/ai/run-store.cjs](<run-store.cjs.md#s-bb384cdf10526916>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [runsDirectory](<run-store.cjs.md#s-690bb4b0ae786720>) — [electron/ai/run-store.cjs:354](<../../../../../../electron/ai/run-store.cjs#L354>)
- [readModelRun](<run-store.cjs.md#s-75a890877dc85513>) — [electron/ai/run-store.cjs:365](<../../../../../../electron/ai/run-store.cjs#L365>)

**Called by (statically resolved):**

- [&lt;anonymous@67:90&gt;.&lt;anonymous@68:19&gt;](<run-store.test.cjs.md#s-5d6ef5752ae8c7f2>) — [electron/ai/run-store.test.cjs:81](<../../../../../../electron/ai/run-store.test.cjs#L81>)
- [main](<../../scripts/m72-live-proof.cjs.md#s-1bf125f268bf686d>) — [scripts/m72-live-proof.cjs:49](<../../../../../../scripts/m72-live-proof.cjs#L49>)

Unresolved / external call sites: 6.

- fs.readdir — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:354](<../../../../../../electron/ai/run-store.cjs#L354>)
- entries .filter((item) =&gt; item.isFile() && item.name.endsWith(".json")) .sort — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:362](<../../../../../../electron/ai/run-store.cjs#L362>)
- entries .filter — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:362](<../../../../../../electron/ai/run-store.cjs#L362>)
- records.push — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:365](<../../../../../../electron/ai/run-store.cjs#L365>)
- entry.name.slice — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:365](<../../../../../../electron/ai/run-store.cjs#L365>)
- records.sort — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:366](<../../../../../../electron/ai/run-store.cjs#L366>)

**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:81](<../../../../../../electron/ai/run-store.test.cjs#L81>) — static-call-site; coverage not established.
- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-a535d0c96def1be8"></a>

## listModelRuns.&lt;anonymous@363:13&gt;

[electron/ai/run-store.cjs:363](<../../../../../../electron/ai/run-store.cjs#L363>) · ArrowFunction · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [listModelRuns](<run-store.cjs.md#s-a86530240ff2b311>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| item | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- item.isFile — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:363](<../../../../../../electron/ai/run-store.cjs#L363>)
- item.name.endsWith — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:363](<../../../../../../electron/ai/run-store.cjs#L363>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-3ae9c1243bb9f85a"></a>

## listModelRuns.&lt;anonymous@364:11&gt;

[electron/ai/run-store.cjs:364](<../../../../../../electron/ai/run-store.cjs#L364>) · ArrowFunction · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [listModelRuns](<run-store.cjs.md#s-a86530240ff2b311>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |
| b | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- a.name.localeCompare — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:364](<../../../../../../electron/ai/run-store.cjs#L364>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.

<a id="s-f97a6cc6a3487ecc"></a>

## listModelRuns.&lt;anonymous@367:5&gt;

[electron/ai/run-store.cjs:367](<../../../../../../electron/ai/run-store.cjs#L367>) · ArrowFunction · production · [Retained AI runtime](<../../../../modules/ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [listModelRuns](<run-store.cjs.md#s-a86530240ff2b311>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |
| b | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- b.startedAt.localeCompare — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:368](<../../../../../../electron/ai/run-store.cjs#L368>)
- a.runId.localeCompare — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:368](<../../../../../../electron/ai/run-store.cjs#L368>)

**Related tests / acceptance harnesses:**

- [electron/ai/front-office-engine.test.cjs:34](<../../../../../../electron/ai/front-office-engine.test.cjs#L34>) — file-import-only; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-runtime-kernel-smoke.cjs:149](<../../../../../../scripts/acceptance/electron-runtime-kernel-smoke.cjs#L149>) — file-import-only; coverage not established.
