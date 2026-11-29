# scripts/code-atlas/generate.cjs: symbols

[Atlas](<../../../../README.md>) / [Development and acceptance tooling](<../../../../modules/tooling.md>) / [scripts/code-atlas/generate.cjs:1](<../../../../../../scripts/code-atlas/generate.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/code-atlas/generate.cjs](<generate.cjs.md#s-ac803ea826afb250>) (Module)
- [included](<generate.cjs.md#s-2a2e1b797f0a0359>) (FunctionDeclaration)
- [included.&lt;anonymous@45:26&gt;](<generate.cjs.md#s-7385d76692268859>) (ArrowFunction)
- [inventory](<generate.cjs.md#s-02a34d5fca877940>) (FunctionDeclaration)
- [buildAtlas](<generate.cjs.md#s-5686d6c95fadcfb1>) (FunctionDeclaration)
- [existingArtifacts](<generate.cjs.md#s-1b96a2903538eadf>) (FunctionDeclaration)
- [existingArtifacts.visit](<generate.cjs.md#s-dd28c700a71033ec>) (FunctionDeclaration)
- [validateLinks](<generate.cjs.md#s-c4520120bef6439c>) (FunctionDeclaration)
- [validateLinks.&lt;anonymous@166:45&gt;](<generate.cjs.md#s-abb562baabe5aeb4>) (ArrowFunction)
- [validateLinks.&lt;anonymous@170:55&gt;](<generate.cjs.md#s-b69750fa4f7bb44a>) (ArrowFunction)
- [validateLinks.&lt;anonymous@171:54&gt;](<generate.cjs.md#s-5e3d799405e370a3>) (ArrowFunction)
- [checkAtlas](<generate.cjs.md#s-a5c4f7067cb92d0b>) (FunctionDeclaration)
- [writeAtlas](<generate.cjs.md#s-c248b316de4d682d>) (FunctionDeclaration)
- [writeAtlas.&lt;anonymous@231:7&gt;](<generate.cjs.md#s-dc5b5d72209f8a7d>) (ArrowFunction)
- [writeAtlas.&lt;anonymous@238:38&gt;](<generate.cjs.md#s-0f5409d556fd2850>) (ArrowFunction)

<a id="s-ac803ea826afb250"></a>

## scripts/code-atlas/generate.cjs

[scripts/code-atlas/generate.cjs:1](<../../../../../../scripts/code-atlas/generate.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 9.

- require — module-loader; [scripts/code-atlas/generate.cjs:1](<../../../../../../scripts/code-atlas/generate.cjs#L1>)
- require — module-loader; [scripts/code-atlas/generate.cjs:2](<../../../../../../scripts/code-atlas/generate.cjs#L2>)
- require — module-loader; [scripts/code-atlas/generate.cjs:3](<../../../../../../scripts/code-atlas/generate.cjs#L3>)
- require — module-loader; [scripts/code-atlas/generate.cjs:4](<../../../../../../scripts/code-atlas/generate.cjs#L4>)
- require — module-loader; [scripts/code-atlas/generate.cjs:5](<../../../../../../scripts/code-atlas/generate.cjs#L5>)
- require — module-loader; [scripts/code-atlas/generate.cjs:6](<../../../../../../scripts/code-atlas/generate.cjs#L6>)
- require — module-loader; [scripts/code-atlas/generate.cjs:7](<../../../../../../scripts/code-atlas/generate.cjs#L7>)
- require — module-loader; [scripts/code-atlas/generate.cjs:8](<../../../../../../scripts/code-atlas/generate.cjs#L8>)
- 1 additional sites in [symbol-index.json](<../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [scripts/code-atlas/atlas.test.cjs:15](<../../../../../../scripts/code-atlas/atlas.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-2a2e1b797f0a0359"></a>

## included

[scripts/code-atlas/generate.cjs:42](<../../../../../../scripts/code-atlas/generate.cjs#L42>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

Defines repository intelligence scope; excludes local state/secrets and its own generated artifacts.

Purpose evidence: jsdoc.

Exported as: included ([scripts/code-atlas/generate.cjs:1](<../../../../../../scripts/code-atlas/generate.cjs#L1>)).

Lexical owner: [scripts/code-atlas/generate.cjs](<generate.cjs.md#s-ac803ea826afb250>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| file | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@319:114&gt;](<atlas.test.cjs.md#s-390f347db0ddaf57>) — [scripts/code-atlas/atlas.test.cjs:331](<../../../../../../scripts/code-atlas/atlas.test.cjs#L331>)
- [&lt;anonymous@319:114&gt;](<atlas.test.cjs.md#s-390f347db0ddaf57>) — [scripts/code-atlas/atlas.test.cjs:332](<../../../../../../scripts/code-atlas/atlas.test.cjs#L332>)
- [&lt;anonymous@319:114&gt;](<atlas.test.cjs.md#s-390f347db0ddaf57>) — [scripts/code-atlas/atlas.test.cjs:333](<../../../../../../scripts/code-atlas/atlas.test.cjs#L333>)

Unresolved / external call sites: 8.

- file.startsWith — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:44](<../../../../../../scripts/code-atlas/generate.cjs#L44>)
- file.split("/").some — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:45](<../../../../../../scripts/code-atlas/generate.cjs#L45>)
- file.split — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:45](<../../../../../../scripts/code-atlas/generate.cjs#L45>)
- path.posix.basename — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:48](<../../../../../../scripts/code-atlas/generate.cjs#L48>)
- /^\\.env(?!\\.example$)/.test — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:50](<../../../../../../scripts/code-atlas/generate.cjs#L50>)
- /(?:\\.engine-private\\.pem&#124;\\.tsbuildinfo&#124;\\.log&#124;\\.db&#124;\\.sqlite\\d?)$/.test — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:51](<../../../../../../scripts/code-atlas/generate.cjs#L51>)
- /^(?:provider-credentials&#124;model-settings&#124;vault-settings&#124;agents&#124;credentials&#124;tokens)\\.json$/.test — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:54](<../../../../../../scripts/code-atlas/generate.cjs#L54>)
- file.startsWith — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:57](<../../../../../../scripts/code-atlas/generate.cjs#L57>)

**Related tests / acceptance harnesses:**

- [scripts/code-atlas/atlas.test.cjs:331](<../../../../../../scripts/code-atlas/atlas.test.cjs#L331>) — static-call-site; coverage not established.
- [scripts/code-atlas/atlas.test.cjs:332](<../../../../../../scripts/code-atlas/atlas.test.cjs#L332>) — static-call-site; coverage not established.
- [scripts/code-atlas/atlas.test.cjs:333](<../../../../../../scripts/code-atlas/atlas.test.cjs#L333>) — static-call-site; coverage not established.
- [scripts/code-atlas/atlas.test.cjs:15](<../../../../../../scripts/code-atlas/atlas.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-7385d76692268859"></a>

## included.&lt;anonymous@45:26&gt;

[scripts/code-atlas/generate.cjs:45](<../../../../../../scripts/code-atlas/generate.cjs#L45>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [included](<generate.cjs.md#s-2a2e1b797f0a0359>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| part | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- EXCLUDED.has — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:45](<../../../../../../scripts/code-atlas/generate.cjs#L45>)

**Related tests / acceptance harnesses:**

- [scripts/code-atlas/atlas.test.cjs:15](<../../../../../../scripts/code-atlas/atlas.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-02a34d5fca877940"></a>

## inventory

[scripts/code-atlas/generate.cjs:63](<../../../../../../scripts/code-atlas/generate.cjs#L63>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

Inventories ignored-aware repository files using ripgrep; fails if source paths are symlinks or escape the root.

Purpose evidence: jsdoc.

Exported as: inventory ([scripts/code-atlas/generate.cjs:1](<../../../../../../scripts/code-atlas/generate.cjs#L1>)).

Lexical owner: [scripts/code-atlas/generate.cjs](<generate.cjs.md#s-ac803ea826afb250>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [buildAtlas](<generate.cjs.md#s-5686d6c95fadcfb1>) — [scripts/code-atlas/generate.cjs:108](<../../../../../../scripts/code-atlas/generate.cjs#L108>)

Unresolved / external call sites: 13.

- execFileSync( "rg", &#91; "--files", "--hidden", "-g", "!.git", "-g", "!node_modules", "-g", "!docs/code-atlas", "-g", "!.next", "-g", "!out", "-g", "!dist", "-g", "!tmp", "-g", "!test — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:64](<../../../../../../scripts/code-atlas/generate.cjs#L64>)
- execFileSync( "rg", &#91; "--files", "--hidden", "-g", "!.git", "-g", "!node_modules", "-g", "!docs/code-atlas", "-g", "!.next", "-g", "!out", "-g", "!dist", "-g", "!tmp", "-g", "!test — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:64](<../../../../../../scripts/code-atlas/generate.cjs#L64>)
- execFileSync( "rg", &#91; "--files", "--hidden", "-g", "!.git", "-g", "!node_modules", "-g", "!docs/code-atlas", "-g", "!.next", "-g", "!out", "-g", "!dist", "-g", "!tmp", "-g", "!test — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:64](<../../../../../../scripts/code-atlas/generate.cjs#L64>)
- execFileSync( "rg", &#91; "--files", "--hidden", "-g", "!.git", "-g", "!node_modules", "-g", "!docs/code-atlas", "-g", "!.next", "-g", "!out", "-g", "!dist", "-g", "!tmp", "-g", "!test — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:64](<../../../../../../scripts/code-atlas/generate.cjs#L64>)
- execFileSync( "rg", &#91; "--files", "--hidden", "-g", "!.git", "-g", "!node_modules", "-g", "!docs/code-atlas", "-g", "!.next", "-g", "!out", "-g", "!dist", "-g", "!tmp", "-g", "!test — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:64](<../../../../../../scripts/code-atlas/generate.cjs#L64>)
- execFileSync( "rg", &#91; "--files", "--hidden", "-g", "!.git", "-g", "!node_modules", "-g", "!docs/code-atlas", "-g", "!.next", "-g", "!out", "-g", "!dist", "-g", "!tmp", "-g", "!test — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:64](<../../../../../../scripts/code-atlas/generate.cjs#L64>)
- execFileSync — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:64](<../../../../../../scripts/code-atlas/generate.cjs#L64>)
- path.resolve — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:95](<../../../../../../scripts/code-atlas/generate.cjs#L95>)
- 5 additional sites in [symbol-index.json](<../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [scripts/code-atlas/atlas.test.cjs:15](<../../../../../../scripts/code-atlas/atlas.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-5686d6c95fadcfb1"></a>

## buildAtlas

[scripts/code-atlas/generate.cjs:106](<../../../../../../scripts/code-atlas/generate.cjs#L106>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

Builds artifacts in memory; reads only inventoried code, selected JSON contracts and package declarations.

Purpose evidence: jsdoc.

Exported as: buildAtlas ([scripts/code-atlas/generate.cjs:1](<../../../../../../scripts/code-atlas/generate.cjs#L1>)).

Lexical owner: [scripts/code-atlas/generate.cjs](<generate.cjs.md#s-ac803ea826afb250>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| { files = inventory(root), architecture = true } | { files?: any; architecture?: boolean; } | compiler-inferred | optional, default present |

Returns: { data: { schemaVersion: number; analyzer: { name: string; typescriptVersion: any; externalTypesLoaded: boolean; sourceBodiesExecuted: boolean; }; inventory: any; files: {}; symbols: {}; dependencies: {}; exports: {}; calls: {}; unresolvedCalls: {}; diagnostics: {}; }; artifacts: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [inventory](<generate.cjs.md#s-02a34d5fca877940>) — [scripts/code-atlas/generate.cjs:108](<../../../../../../scripts/code-atlas/generate.cjs#L108>)
- [analyze](<analyze.cjs.md#s-50c93f94f5c6bf5b>) — [scripts/code-atlas/generate.cjs:110](<../../../../../../scripts/code-atlas/generate.cjs#L110>)
- [appendPowerShell](<powershell.cjs.md#s-ebdb565846169f3a>) — [scripts/code-atlas/generate.cjs:111](<../../../../../../scripts/code-atlas/generate.cjs#L111>)
- [discoverIpc](<ipc.cjs.md#s-c350b63746d45342>) — [scripts/code-atlas/generate.cjs:112](<../../../../../../scripts/code-atlas/generate.cjs#L112>)
- [render](<render.cjs.md#s-3ce6b06b955629ed>) — [scripts/code-atlas/generate.cjs:121](<../../../../../../scripts/code-atlas/generate.cjs#L121>)

**Called by (statically resolved):**

- [main](<../code-atlas.cjs.md#s-2ad6b99e90e1524d>) — [scripts/code-atlas.cjs:13](<../../../../../../scripts/code-atlas.cjs#L13>)
- [&lt;anonymous@208:125&gt;](<atlas.test.cjs.md#s-0d996b01dc2fd63f>) — [scripts/code-atlas/atlas.test.cjs:233](<../../../../../../scripts/code-atlas/atlas.test.cjs#L233>)
- [&lt;anonymous@208:125&gt;](<atlas.test.cjs.md#s-0d996b01dc2fd63f>) — [scripts/code-atlas/atlas.test.cjs:234](<../../../../../../scripts/code-atlas/atlas.test.cjs#L234>)
- [&lt;anonymous@208:125&gt;](<atlas.test.cjs.md#s-0d996b01dc2fd63f>) — [scripts/code-atlas/atlas.test.cjs:283](<../../../../../../scripts/code-atlas/atlas.test.cjs#L283>)

Unresolved / external call sites: 9.

- JSON.parse — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:114](<../../../../../../scripts/code-atlas/generate.cjs#L114>)
- fs.readFileSync — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:115](<../../../../../../scripts/code-atlas/generate.cjs#L115>)
- path.join — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:115](<../../../../../../scripts/code-atlas/generate.cjs#L115>)
- Error — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:118](<../../../../../../scripts/code-atlas/generate.cjs#L118>)
- JSON.stringify — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:119](<../../../../../../scripts/code-atlas/generate.cjs#L119>)
- &#91;...artifacts.keys(), MANIFEST&#93;.sort — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:122](<../../../../../../scripts/code-atlas/generate.cjs#L122>)
- artifacts.keys — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:122](<../../../../../../scripts/code-atlas/generate.cjs#L122>)
- artifacts.set — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:123](<../../../../../../scripts/code-atlas/generate.cjs#L123>)
- 1 additional sites in [symbol-index.json](<../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [scripts/code-atlas/atlas.test.cjs:233](<../../../../../../scripts/code-atlas/atlas.test.cjs#L233>) — static-call-site; coverage not established.
- [scripts/code-atlas/atlas.test.cjs:234](<../../../../../../scripts/code-atlas/atlas.test.cjs#L234>) — static-call-site; coverage not established.
- [scripts/code-atlas/atlas.test.cjs:283](<../../../../../../scripts/code-atlas/atlas.test.cjs#L283>) — static-call-site; coverage not established.
- [scripts/code-atlas/atlas.test.cjs:15](<../../../../../../scripts/code-atlas/atlas.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-1b96a2903538eadf"></a>

## existingArtifacts

[scripts/code-atlas/generate.cjs:135](<../../../../../../scripts/code-atlas/generate.cjs#L135>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

Lists existing Atlas files without following links, rejecting non-files and unsafe generated output ancestors.

Purpose evidence: jsdoc.

Lexical owner: [scripts/code-atlas/generate.cjs](<generate.cjs.md#s-ac803ea826afb250>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [existingArtifacts.visit](<generate.cjs.md#s-dd28c700a71033ec>) — [scripts/code-atlas/generate.cjs:158](<../../../../../../scripts/code-atlas/generate.cjs#L158>)

**Called by (statically resolved):**

- [checkAtlas](<generate.cjs.md#s-a5c4f7067cb92d0b>) — [scripts/code-atlas/generate.cjs:209](<../../../../../../scripts/code-atlas/generate.cjs#L209>)
- [writeAtlas](<generate.cjs.md#s-c248b316de4d682d>) — [scripts/code-atlas/generate.cjs:224](<../../../../../../scripts/code-atlas/generate.cjs#L224>)

Unresolved / external call sites: 9.

- path.join — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:137](<../../../../../../scripts/code-atlas/generate.cjs#L137>)
- path.join — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:138](<../../../../../../scripts/code-atlas/generate.cjs#L138>)
- fs.existsSync — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:140](<../../../../../../scripts/code-atlas/generate.cjs#L140>)
- fs.lstatSync(directory).isSymbolicLink — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:141](<../../../../../../scripts/code-atlas/generate.cjs#L141>)
- fs.lstatSync — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:141](<../../../../../../scripts/code-atlas/generate.cjs#L141>)
- fs.lstatSync(directory).isDirectory — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:142](<../../../../../../scripts/code-atlas/generate.cjs#L142>)
- fs.lstatSync — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:142](<../../../../../../scripts/code-atlas/generate.cjs#L142>)
- Error — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:144](<../../../../../../scripts/code-atlas/generate.cjs#L144>)
- 1 additional sites in [symbol-index.json](<../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [scripts/code-atlas/atlas.test.cjs:15](<../../../../../../scripts/code-atlas/atlas.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-dd28c700a71033ec"></a>

## existingArtifacts.visit

[scripts/code-atlas/generate.cjs:146](<../../../../../../scripts/code-atlas/generate.cjs#L146>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

Traverses only the generated documentation directory and reports repository-relative file names.

Purpose evidence: jsdoc.

Lexical owner: [existingArtifacts](<generate.cjs.md#s-1b96a2903538eadf>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| directory | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [existingArtifacts.visit](<generate.cjs.md#s-dd28c700a71033ec>) — [scripts/code-atlas/generate.cjs:152](<../../../../../../scripts/code-atlas/generate.cjs#L152>)
- [portable](<catalog.cjs.md#s-3823f18765a04090>) — [scripts/code-atlas/generate.cjs:154](<../../../../../../scripts/code-atlas/generate.cjs#L154>)

**Called by (statically resolved):**

- [existingArtifacts.visit](<generate.cjs.md#s-dd28c700a71033ec>) — [scripts/code-atlas/generate.cjs:152](<../../../../../../scripts/code-atlas/generate.cjs#L152>)
- [existingArtifacts](<generate.cjs.md#s-1b96a2903538eadf>) — [scripts/code-atlas/generate.cjs:158](<../../../../../../scripts/code-atlas/generate.cjs#L158>)

Unresolved / external call sites: 10.

- fs.existsSync — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:147](<../../../../../../scripts/code-atlas/generate.cjs#L147>)
- fs.readdirSync — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:148](<../../../../../../scripts/code-atlas/generate.cjs#L148>)
- path.join — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:149](<../../../../../../scripts/code-atlas/generate.cjs#L149>)
- entry.isSymbolicLink — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:150](<../../../../../../scripts/code-atlas/generate.cjs#L150>)
- Error — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:151](<../../../../../../scripts/code-atlas/generate.cjs#L151>)
- entry.isDirectory — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:152](<../../../../../../scripts/code-atlas/generate.cjs#L152>)
- entry.isFile — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:153](<../../../../../../scripts/code-atlas/generate.cjs#L153>)
- found.push — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:154](<../../../../../../scripts/code-atlas/generate.cjs#L154>)
- 2 additional sites in [symbol-index.json](<../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [scripts/code-atlas/atlas.test.cjs:15](<../../../../../../scripts/code-atlas/atlas.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-c4520120bef6439c"></a>

## validateLinks

[scripts/code-atlas/generate.cjs:163](<../../../../../../scripts/code-atlas/generate.cjs#L163>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

Validates generated relative links, explicit symbol anchors and source-line bounds against virtual artifacts and the source inventory.

Purpose evidence: jsdoc.

Exported as: validateLinks ([scripts/code-atlas/generate.cjs:1](<../../../../../../scripts/code-atlas/generate.cjs#L1>)).

Lexical owner: [scripts/code-atlas/generate.cjs](<generate.cjs.md#s-ac803ea826afb250>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| artifacts | any | compiler-inferred | required |
| data | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@208:125&gt;](<atlas.test.cjs.md#s-0d996b01dc2fd63f>) — [scripts/code-atlas/atlas.test.cjs:236](<../../../../../../scripts/code-atlas/atlas.test.cjs#L236>)
- [&lt;anonymous@208:125&gt;](<atlas.test.cjs.md#s-0d996b01dc2fd63f>) — [scripts/code-atlas/atlas.test.cjs:270](<../../../../../../scripts/code-atlas/atlas.test.cjs#L270>)
- [&lt;anonymous@208:125&gt;](<atlas.test.cjs.md#s-0d996b01dc2fd63f>) — [scripts/code-atlas/atlas.test.cjs:275](<../../../../../../scripts/code-atlas/atlas.test.cjs#L275>)
- [checkAtlas](<generate.cjs.md#s-a5c4f7067cb92d0b>) — [scripts/code-atlas/generate.cjs:208](<../../../../../../scripts/code-atlas/generate.cjs#L208>)
- [writeAtlas](<generate.cjs.md#s-c248b316de4d682d>) — [scripts/code-atlas/generate.cjs:222](<../../../../../../scripts/code-atlas/generate.cjs#L222>)

Unresolved / external call sites: 30.

- Set — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:165](<../../../../../../scripts/code-atlas/generate.cjs#L165>)
- Map — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:166](<../../../../../../scripts/code-atlas/generate.cjs#L166>)
- data.files.map — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:166](<../../../../../../scripts/code-atlas/generate.cjs#L166>)
- /\\.(?:md&#124;svg)$/.test — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:168](<../../../../../../scripts/code-atlas/generate.cjs#L168>)
- file.endsWith — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:169](<../../../../../../scripts/code-atlas/generate.cjs#L169>)
- &#91;...content.matchAll(/\\&#93;\\(&lt;(&#91;^&gt;&#93;+)&gt;\\)/g)&#93;.map — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:170](<../../../../../../scripts/code-atlas/generate.cjs#L170>)
- content.matchAll — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:170](<../../../../../../scripts/code-atlas/generate.cjs#L170>)
- &#91;...content.matchAll(/href="(&#91;^"&#93;+)"/g)&#93;.map — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:171](<../../../../../../scripts/code-atlas/generate.cjs#L171>)
- 22 additional sites in [symbol-index.json](<../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [scripts/code-atlas/atlas.test.cjs:236](<../../../../../../scripts/code-atlas/atlas.test.cjs#L236>) — static-call-site; coverage not established.
- [scripts/code-atlas/atlas.test.cjs:270](<../../../../../../scripts/code-atlas/atlas.test.cjs#L270>) — static-call-site; coverage not established.
- [scripts/code-atlas/atlas.test.cjs:275](<../../../../../../scripts/code-atlas/atlas.test.cjs#L275>) — static-call-site; coverage not established.
- [scripts/code-atlas/atlas.test.cjs:15](<../../../../../../scripts/code-atlas/atlas.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-abb562baabe5aeb4"></a>

## validateLinks.&lt;anonymous@166:45&gt;

[scripts/code-atlas/generate.cjs:166](<../../../../../../scripts/code-atlas/generate.cjs#L166>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateLinks](<generate.cjs.md#s-c4520120bef6439c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| file | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [scripts/code-atlas/atlas.test.cjs:15](<../../../../../../scripts/code-atlas/atlas.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-b69750fa4f7bb44a"></a>

## validateLinks.&lt;anonymous@170:55&gt;

[scripts/code-atlas/generate.cjs:170](<../../../../../../scripts/code-atlas/generate.cjs#L170>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateLinks](<generate.cjs.md#s-c4520120bef6439c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| match | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [scripts/code-atlas/atlas.test.cjs:15](<../../../../../../scripts/code-atlas/atlas.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-5e3d799405e370a3"></a>

## validateLinks.&lt;anonymous@171:54&gt;

[scripts/code-atlas/generate.cjs:171](<../../../../../../scripts/code-atlas/generate.cjs#L171>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateLinks](<generate.cjs.md#s-c4520120bef6439c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| match | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [scripts/code-atlas/atlas.test.cjs:15](<../../../../../../scripts/code-atlas/atlas.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-a5c4f7067cb92d0b"></a>

## checkAtlas

[scripts/code-atlas/generate.cjs:207](<../../../../../../scripts/code-atlas/generate.cjs#L207>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

Compares exact generated bytes and reports stale/missing/extra files without mutating the repository.

Purpose evidence: jsdoc.

Exported as: checkAtlas ([scripts/code-atlas/generate.cjs:1](<../../../../../../scripts/code-atlas/generate.cjs#L1>)).

Lexical owner: [scripts/code-atlas/generate.cjs](<generate.cjs.md#s-ac803ea826afb250>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| artifacts | any | compiler-inferred | required |
| data | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [validateLinks](<generate.cjs.md#s-c4520120bef6439c>) — [scripts/code-atlas/generate.cjs:208](<../../../../../../scripts/code-atlas/generate.cjs#L208>)
- [existingArtifacts](<generate.cjs.md#s-1b96a2903538eadf>) — [scripts/code-atlas/generate.cjs:209](<../../../../../../scripts/code-atlas/generate.cjs#L209>)

**Called by (statically resolved):**

- [main](<../code-atlas.cjs.md#s-2ad6b99e90e1524d>) — [scripts/code-atlas.cjs:15](<../../../../../../scripts/code-atlas.cjs#L15>)
- [&lt;anonymous@208:125&gt;](<atlas.test.cjs.md#s-0d996b01dc2fd63f>) — [scripts/code-atlas/atlas.test.cjs:238](<../../../../../../scripts/code-atlas/atlas.test.cjs#L238>)
- [&lt;anonymous@208:125&gt;](<atlas.test.cjs.md#s-0d996b01dc2fd63f>) — [scripts/code-atlas/atlas.test.cjs:242](<../../../../../../scripts/code-atlas/atlas.test.cjs#L242>)
- [&lt;anonymous@208:125&gt;](<atlas.test.cjs.md#s-0d996b01dc2fd63f>) — [scripts/code-atlas/atlas.test.cjs:252](<../../../../../../scripts/code-atlas/atlas.test.cjs#L252>)

Unresolved / external call sites: 7.

- existing.includes — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:211](<../../../../../../scripts/code-atlas/generate.cjs#L211>)
- issues.push — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:211](<../../../../../../scripts/code-atlas/generate.cjs#L211>)
- fs.readFileSync — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:212](<../../../../../../scripts/code-atlas/generate.cjs#L212>)
- path.join — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:212](<../../../../../../scripts/code-atlas/generate.cjs#L212>)
- issues.push — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:213](<../../../../../../scripts/code-atlas/generate.cjs#L213>)
- artifacts.has — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:216](<../../../../../../scripts/code-atlas/generate.cjs#L216>)
- issues.push — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:216](<../../../../../../scripts/code-atlas/generate.cjs#L216>)

**Related tests / acceptance harnesses:**

- [scripts/code-atlas/atlas.test.cjs:238](<../../../../../../scripts/code-atlas/atlas.test.cjs#L238>) — static-call-site; coverage not established.
- [scripts/code-atlas/atlas.test.cjs:242](<../../../../../../scripts/code-atlas/atlas.test.cjs#L242>) — static-call-site; coverage not established.
- [scripts/code-atlas/atlas.test.cjs:252](<../../../../../../scripts/code-atlas/atlas.test.cjs#L252>) — static-call-site; coverage not established.
- [scripts/code-atlas/atlas.test.cjs:15](<../../../../../../scripts/code-atlas/atlas.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-c248b316de4d682d"></a>

## writeAtlas

[scripts/code-atlas/generate.cjs:221](<../../../../../../scripts/code-atlas/generate.cjs#L221>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

Writes only generated Atlas artifacts. Removes obsolete previously owned files, while refusing to overwrite/delete unexpected manual files.

Purpose evidence: jsdoc.

Exported as: writeAtlas ([scripts/code-atlas/generate.cjs:1](<../../../../../../scripts/code-atlas/generate.cjs#L1>)).

Lexical owner: [scripts/code-atlas/generate.cjs](<generate.cjs.md#s-ac803ea826afb250>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| artifacts | any | compiler-inferred | required |
| data | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [validateLinks](<generate.cjs.md#s-c4520120bef6439c>) — [scripts/code-atlas/generate.cjs:222](<../../../../../../scripts/code-atlas/generate.cjs#L222>)
- [existingArtifacts](<generate.cjs.md#s-1b96a2903538eadf>) — [scripts/code-atlas/generate.cjs:224](<../../../../../../scripts/code-atlas/generate.cjs#L224>)

**Called by (statically resolved):**

- [main](<../code-atlas.cjs.md#s-2ad6b99e90e1524d>) — [scripts/code-atlas.cjs:21](<../../../../../../scripts/code-atlas.cjs#L21>)
- [&lt;anonymous@208:125&gt;](<atlas.test.cjs.md#s-0d996b01dc2fd63f>) — [scripts/code-atlas/atlas.test.cjs:237](<../../../../../../scripts/code-atlas/atlas.test.cjs#L237>)
- [&lt;anonymous@208:125&gt;.&lt;anonymous@257:5&gt;](<atlas.test.cjs.md#s-1e13f51e6518c262>) — [scripts/code-atlas/atlas.test.cjs:257](<../../../../../../scripts/code-atlas/atlas.test.cjs#L257>)

Unresolved / external call sites: 23.

- Error — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:223](<../../../../../../scripts/code-atlas/generate.cjs#L223>)
- linkErrors.join — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:223](<../../../../../../scripts/code-atlas/generate.cjs#L223>)
- existing.includes — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:225](<../../../../../../scripts/code-atlas/generate.cjs#L225>)
- JSON.parse — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:226](<../../../../../../scripts/code-atlas/generate.cjs#L226>)
- fs.readFileSync — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:226](<../../../../../../scripts/code-atlas/generate.cjs#L226>)
- path.join — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:226](<../../../../../../scripts/code-atlas/generate.cjs#L226>)
- Array.isArray — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:229](<../../../../../../scripts/code-atlas/generate.cjs#L229>)
- previous.some — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:230](<../../../../../../scripts/code-atlas/generate.cjs#L230>)
- 15 additional sites in [symbol-index.json](<../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

- [scripts/code-atlas/atlas.test.cjs:237](<../../../../../../scripts/code-atlas/atlas.test.cjs#L237>) — static-call-site; coverage not established.
- [scripts/code-atlas/atlas.test.cjs:257](<../../../../../../scripts/code-atlas/atlas.test.cjs#L257>) — static-call-site; coverage not established.
- [scripts/code-atlas/atlas.test.cjs:15](<../../../../../../scripts/code-atlas/atlas.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-dc5b5d72209f8a7d"></a>

## writeAtlas.&lt;anonymous@231:7&gt;

[scripts/code-atlas/generate.cjs:231](<../../../../../../scripts/code-atlas/generate.cjs#L231>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [writeAtlas](<generate.cjs.md#s-c248b316de4d682d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| file | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- file.startsWith — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:233](<../../../../../../scripts/code-atlas/generate.cjs#L233>)
- path.posix.normalize — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:234](<../../../../../../scripts/code-atlas/generate.cjs#L234>)

**Related tests / acceptance harnesses:**

- [scripts/code-atlas/atlas.test.cjs:15](<../../../../../../scripts/code-atlas/atlas.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-0f5409d556fd2850"></a>

## writeAtlas.&lt;anonymous@238:38&gt;

[scripts/code-atlas/generate.cjs:238](<../../../../../../scripts/code-atlas/generate.cjs#L238>) · ArrowFunction · tooling · [Development and acceptance tooling](<../../../../modules/tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [writeAtlas](<generate.cjs.md#s-c248b316de4d682d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| file | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- previous.includes — external-or-dynamic-dispatch; [scripts/code-atlas/generate.cjs:238](<../../../../../../scripts/code-atlas/generate.cjs#L238>)

**Related tests / acceptance harnesses:**

- [scripts/code-atlas/atlas.test.cjs:15](<../../../../../../scripts/code-atlas/atlas.test.cjs#L15>) — file-import-only; coverage not established.
