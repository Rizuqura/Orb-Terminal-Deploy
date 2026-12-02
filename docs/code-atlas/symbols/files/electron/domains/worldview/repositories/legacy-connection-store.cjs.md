# electron/domains/worldview/repositories/legacy-connection-store.cjs: symbols

[Atlas](<../../../../../../README.md>) / [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>) / [electron/domains/worldview/repositories/legacy-connection-store.cjs:1](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/worldview/repositories/legacy-connection-store.cjs](<legacy-connection-store.cjs.md#s-ef66afd73a1dd318>) (Module)
- [connectorPath](<legacy-connection-store.cjs.md#s-cf9d4412174455f8>) (FunctionDeclaration)
- [readConnector](<legacy-connection-store.cjs.md#s-a8c99af572bece9f>) (FunctionDeclaration)
- [loadConnectors](<legacy-connection-store.cjs.md#s-b0d61ea194bcf31c>) (FunctionDeclaration)
- [loadConnectors.readRelationships](<legacy-connection-store.cjs.md#s-c6b81992093f06ae>) (FunctionExpression)
- [createConnector](<legacy-connection-store.cjs.md#s-ca0f6ab5a12d0d8b>) (FunctionDeclaration)
- [createConnector.writeRelationship](<legacy-connection-store.cjs.md#s-c1afdb07a6dc6411>) (FunctionExpression)
- [updateConnector](<legacy-connection-store.cjs.md#s-e30dee9b778e4a27>) (FunctionDeclaration)
- [updateConnector.editRelationship](<legacy-connection-store.cjs.md#s-c219f8da2bbc5cb7>) (FunctionExpression)
- [deleteConnector](<legacy-connection-store.cjs.md#s-9cb04994d0a23af7>) (FunctionDeclaration)
- [deleteConnector.removeRelationship](<legacy-connection-store.cjs.md#s-0d22f786e1e5f769>) (FunctionExpression)

<a id="s-ef66afd73a1dd318"></a>

## electron/domains/worldview/repositories/legacy-connection-store.cjs

[electron/domains/worldview/repositories/legacy-connection-store.cjs:1](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L1>) · Module · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- require — module-loader; [electron/domains/worldview/repositories/legacy-connection-store.cjs:1](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L1>)
- require — module-loader; [electron/domains/worldview/repositories/legacy-connection-store.cjs:2](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L2>)
- require — module-loader; [electron/domains/worldview/repositories/legacy-connection-store.cjs:6](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L6>)
- require — module-loader; [electron/domains/worldview/repositories/legacy-connection-store.cjs:10](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L10>)
- require — module-loader; [electron/domains/worldview/repositories/legacy-connection-store.cjs:15](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L15>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-cf9d4412174455f8"></a>

## connectorPath

[electron/domains/worldview/repositories/legacy-connection-store.cjs:18](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L18>) · FunctionDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Resolves a protected relationship record inside the existing WorldView metadata namespace. Invalid IDs/links throw.

Purpose evidence: jsdoc.

Lexical owner: [electron/domains/worldview/repositories/legacy-connection-store.cjs](<legacy-connection-store.cjs.md#s-ef66afd73a1dd318>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [rejectSymlink](<../../../core/persistence/json-store.cjs.md#s-aaddc8aab5c0d073>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:23](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L23>)
- [rejectSymlink](<../../../core/persistence/json-store.cjs.md#s-aaddc8aab5c0d073>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:27](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L27>)

**Called by (statically resolved):**

- [readConnector](<legacy-connection-store.cjs.md#s-a8c99af572bece9f>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:33](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L33>)
- [loadConnectors.readRelationships](<legacy-connection-store.cjs.md#s-c6b81992093f06ae>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:62](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L62>)
- [createConnector.writeRelationship](<legacy-connection-store.cjs.md#s-c1afdb07a6dc6411>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:93](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L93>)
- [deleteConnector.removeRelationship](<legacy-connection-store.cjs.md#s-0d22f786e1e5f769>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:149](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L149>)

Unresolved / external call sites: 4.

- identifier.parse — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:19](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L19>)
- fs.realpath — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:20](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L20>)
- path.join — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:22](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L22>)
- path.join — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:26](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L26>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a8c99af572bece9f"></a>

## readConnector

[electron/domains/worldview/repositories/legacy-connection-store.cjs:32](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L32>) · FunctionDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Reads and validates one bounded record, rejecting corrupt or misidentified metadata.

Purpose evidence: jsdoc.

Lexical owner: [electron/domains/worldview/repositories/legacy-connection-store.cjs](<legacy-connection-store.cjs.md#s-ef66afd73a1dd318>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [connectorPath](<legacy-connection-store.cjs.md#s-cf9d4412174455f8>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:33](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L33>)
- [writeTextAtomic](<../../../core/persistence/json-store.cjs.md#s-eaf1fb4e46036574>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:50](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L50>)

**Called by (statically resolved):**

- [loadConnectors.readRelationships](<legacy-connection-store.cjs.md#s-c6b81992093f06ae>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:76](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L76>)
- [createConnector.writeRelationship](<legacy-connection-store.cjs.md#s-c1afdb07a6dc6411>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:95](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L95>)
- [updateConnector.editRelationship](<legacy-connection-store.cjs.md#s-c219f8da2bbc5cb7>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:119](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L119>)

Unresolved / external call sites: 10.

- fs.stat — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:34](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L34>)
- stats.isFile — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:35](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L35>)
- Error — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:36](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L36>)
- fs.readFile — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:37](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L37>)
- JSON.parse — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:38](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L38>)
- legacyConnectorSchema.safeParse — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:39](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L39>)
- connectorSchema.parse — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:41](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L41>)
- connectorSchema.parse — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:46](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L46>)
- 2 additional sites in [symbol-index.json](<../../../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b0d61ea194bcf31c"></a>

## loadConnectors

[electron/domains/worldview/repositories/legacy-connection-store.cjs:59](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L59>) · FunctionDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Loads every independent relationship, migrating old anchors without imposing a per-port connection cap.

Purpose evidence: jsdoc.

Exported as: loadConnectors ([electron/domains/worldview/repositories/legacy-connection-store.cjs:1](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L1>)), loadConnectors ([electron/domains/entity/connector-store.cjs:1](<../../../../../../../../electron/domains/entity/connector-store.cjs#L1>)).

Lexical owner: [electron/domains/worldview/repositories/legacy-connection-store.cjs](<legacy-connection-store.cjs.md#s-ef66afd73a1dd318>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [connectorMetadata](<../../../ai/agents/entity-jurisdiction.cjs.md#s-fb7275c229a32a69>) — [electron/ai/agents/entity-jurisdiction.cjs:103](<../../../../../../../../electron/ai/agents/entity-jurisdiction.cjs#L103>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:45](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L45>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:101](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L101>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:166](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L166>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:186](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L186>)
- [&lt;anonymous@199:80&gt;](<../../entity/connector-store.test.cjs.md#s-924adbfbdceeaa05>) — [electron/domains/entity/connector-store.test.cjs:232](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L232>)
- [WorldViewRepository.read](<WorldViewRepository.cjs.md#s-91419ef7bf2fa99e>) — [electron/domains/worldview/repositories/WorldViewRepository.cjs:16](<../../../../../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L16>)
- [WorldViewRepository.connectionEntities](<WorldViewRepository.cjs.md#s-a43f5163c18edd36>) — [electron/domains/worldview/repositories/WorldViewRepository.cjs:71](<../../../../../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L71>)
- [&lt;anonymous@237:99&gt;](<../tests/worldview-domain.test.cjs.md#s-6a73c092e3fbb827>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:279](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L279>)
- [&lt;anonymous@237:99&gt;](<../tests/worldview-domain.test.cjs.md#s-6a73c092e3fbb827>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:288](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L288>)
- [&lt;anonymous@351:92&gt;](<../tests/worldview-domain.test.cjs.md#s-5c7ca3edeb158dae>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:391](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L391>)
- [capture](<../../../engines/backend-identity/identity-compiler.cjs.md#s-1f99e7da5df73158>) — [electron/engines/backend-identity/identity-compiler.cjs:220](<../../../../../../../../electron/engines/backend-identity/identity-compiler.cjs#L220>)

Unresolved / external call sites: 1.

- withWorldViewMutation — signature-only-candidate; [electron/domains/worldview/repositories/legacy-connection-store.cjs:61](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L61>)

**Related tests / acceptance harnesses:**

- [electron/domains/entity/connector-store.test.cjs:45](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L45>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:101](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L101>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:166](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L166>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:186](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L186>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:232](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L232>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:279](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L279>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:288](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L288>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:391](<../../../../../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L391>) — static-call-site; coverage not established.

<a id="s-c6b81992093f06ae"></a>

## loadConnectors.readRelationships

[electron/domains/worldview/repositories/legacy-connection-store.cjs:61](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L61>) · FunctionExpression · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [loadConnectors](<legacy-connection-store.cjs.md#s-b0d61ea194bcf31c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [connectorPath](<legacy-connection-store.cjs.md#s-cf9d4412174455f8>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:62](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L62>)
- [readConnector](<legacy-connection-store.cjs.md#s-a8c99af572bece9f>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:76](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L76>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- fs.readdir — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:65](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L65>)
- entries.sort — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:72](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L72>)
- entry.endsWith — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:73](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L73>)
- connectors.push — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:75](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L75>)
- entry.slice — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:76](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L76>)
- issues.push — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:79](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L79>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ca0f6ab5a12d0d8b"></a>

## createConnector

[electron/domains/worldview/repositories/legacy-connection-store.cjs:87](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L87>) · FunctionDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Creates one immutable identity after validating both entities. Exact retries succeed, ID collisions reject, all other records survive.

Purpose evidence: jsdoc.

Exported as: createConnector ([electron/domains/worldview/repositories/legacy-connection-store.cjs:1](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L1>)), createConnector ([electron/domains/entity/connector-store.cjs:1](<../../../../../../../../electron/domains/entity/connector-store.cjs#L1>)).

Lexical owner: [electron/domains/worldview/repositories/legacy-connection-store.cjs](<legacy-connection-store.cjs.md#s-ef66afd73a1dd318>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@84:124&gt;.&lt;anonymous@85:17&gt;](<../../../backend-identity.test.cjs.md#s-f8f1a3d6ac3824e8>) — [electron/backend-identity.test.cjs:108](<../../../../../../../../electron/backend-identity.test.cjs#L108>)
- [&lt;anonymous@84:124&gt;.&lt;anonymous@85:17&gt;](<../../../backend-identity.test.cjs.md#s-f8f1a3d6ac3824e8>) — [electron/backend-identity.test.cjs:114](<../../../../../../../../electron/backend-identity.test.cjs#L114>)
- [&lt;anonymous@15:85&gt;.&lt;anonymous@42:22&gt;](<../../entity/connector-store.test.cjs.md#s-68ede3494df8bdc7>) — [electron/domains/entity/connector-store.test.cjs:42](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L42>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:57](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L57>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:59](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L59>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:63](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L63>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:70](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L70>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:77](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L77>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:85](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L85>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:105](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L105>)
- [WorldViewRepository.createConnection](<WorldViewRepository.cjs.md#s-a831539ba65e984b>) — [electron/domains/worldview/repositories/WorldViewRepository.cjs:59](<../../../../../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L59>)

Unresolved / external call sites: 2.

- connectorSchema.parse — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:88](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L88>)
- withWorldViewMutation — signature-only-candidate; [electron/domains/worldview/repositories/legacy-connection-store.cjs:90](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L90>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:108](<../../../../../../../../electron/backend-identity.test.cjs#L108>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:114](<../../../../../../../../electron/backend-identity.test.cjs#L114>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:42](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L42>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:57](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L57>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:59](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L59>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:63](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L63>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:70](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L70>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:77](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L77>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:85](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L85>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:105](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L105>) — static-call-site; coverage not established.

<a id="s-c1afdb07a6dc6411"></a>

## createConnector.writeRelationship

[electron/domains/worldview/repositories/legacy-connection-store.cjs:90](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L90>) · FunctionExpression · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [createConnector](<legacy-connection-store.cjs.md#s-ca0f6ab5a12d0d8b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [connectorPath](<legacy-connection-store.cjs.md#s-cf9d4412174455f8>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:93](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L93>)
- [readConnector](<legacy-connection-store.cjs.md#s-a8c99af572bece9f>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:95](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L95>)
- [writeTextAtomic](<../../../core/persistence/json-store.cjs.md#s-eaf1fb4e46036574>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:102](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L102>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- readWorldViewChip — signature-only-candidate; [electron/domains/worldview/repositories/legacy-connection-store.cjs:91](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L91>)
- readWorldViewChip — signature-only-candidate; [electron/domains/worldview/repositories/legacy-connection-store.cjs:92](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L92>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:96](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L96>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:96](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L96>)
- Error — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:98](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L98>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:104](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L104>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e30dee9b778e4a27"></a>

## updateConnector

[electron/domains/worldview/repositories/legacy-connection-store.cjs:112](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L112>) · FunctionDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Updates semantic fields of one saved connection atomically. Expected prior metadata rejects stale edits, while exact retries succeed. Invalid endpoints or missing records throw.

Purpose evidence: jsdoc.

Exported as: updateConnector ([electron/domains/worldview/repositories/legacy-connection-store.cjs:1](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L1>)), updateConnector ([electron/domains/entity/connector-store.cjs:1](<../../../../../../../../electron/domains/entity/connector-store.cjs#L1>)).

Lexical owner: [electron/domains/worldview/repositories/legacy-connection-store.cjs](<legacy-connection-store.cjs.md#s-ef66afd73a1dd318>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |
| previousInput | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@84:124&gt;.&lt;anonymous@85:17&gt;](<../../../backend-identity.test.cjs.md#s-f8f1a3d6ac3824e8>) — [electron/backend-identity.test.cjs:137](<../../../../../../../../electron/backend-identity.test.cjs#L137>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:115](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L115>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:116](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L116>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:118](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L118>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:122](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L122>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:134](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L134>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:138](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L138>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:146](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L146>)
- [&lt;anonymous@15:85&gt;.&lt;anonymous@153:21&gt;](<../../entity/connector-store.test.cjs.md#s-6591b4f397c1ab32>) — [electron/domains/entity/connector-store.test.cjs:153](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L153>)
- [WorldViewRepository.updateConnection](<WorldViewRepository.cjs.md#s-e6def28894ad4362>) — [electron/domains/worldview/repositories/WorldViewRepository.cjs:63](<../../../../../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L63>)

Unresolved / external call sites: 4.

- connectorSchema.parse — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:113](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L113>)
- connectorSchema.parse — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:114](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L114>)
- Error — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:116](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L116>)
- withWorldViewMutation — signature-only-candidate; [electron/domains/worldview/repositories/legacy-connection-store.cjs:118](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L118>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:137](<../../../../../../../../electron/backend-identity.test.cjs#L137>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:115](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L115>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:116](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L116>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:118](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L118>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:122](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L122>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:134](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L134>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:138](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L138>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:146](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L146>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:153](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L153>) — static-call-site; coverage not established.

<a id="s-c219f8da2bbc5cb7"></a>

## updateConnector.editRelationship

[electron/domains/worldview/repositories/legacy-connection-store.cjs:118](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L118>) · FunctionExpression · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [updateConnector](<legacy-connection-store.cjs.md#s-e30dee9b778e4a27>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [readConnector](<legacy-connection-store.cjs.md#s-a8c99af572bece9f>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:119](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L119>)
- [writeTextAtomic](<../../../core/persistence/json-store.cjs.md#s-eaf1fb4e46036574>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:136](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L136>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 9.

- Error — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:127](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L127>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:128](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L128>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:128](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L128>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:130](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L130>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:130](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L130>)
- Error — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:131](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L131>)
- readWorldViewChip — signature-only-candidate; [electron/domains/worldview/repositories/legacy-connection-store.cjs:134](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L134>)
- readWorldViewChip — signature-only-candidate; [electron/domains/worldview/repositories/legacy-connection-store.cjs:135](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L135>)
- 1 additional sites in [symbol-index.json](<../../../../../symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9cb04994d0a23af7"></a>

## deleteConnector

[electron/domains/worldview/repositories/legacy-connection-store.cjs:146](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L146>) · FunctionDeclaration · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

Deletes only the specified relationship metadata, allowing safe retries without touching entities or Universe sources.

Purpose evidence: jsdoc.

Exported as: deleteConnector ([electron/domains/worldview/repositories/legacy-connection-store.cjs:1](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L1>)), deleteConnector ([electron/domains/entity/connector-store.cjs:1](<../../../../../../../../electron/domains/entity/connector-store.cjs#L1>)).

Lexical owner: [electron/domains/worldview/repositories/legacy-connection-store.cjs](<legacy-connection-store.cjs.md#s-ef66afd73a1dd318>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@84:124&gt;.&lt;anonymous@85:17&gt;](<../../../backend-identity.test.cjs.md#s-f8f1a3d6ac3824e8>) — [electron/backend-identity.test.cjs:149](<../../../../../../../../electron/backend-identity.test.cjs#L149>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:91](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L91>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:184](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L184>)
- [&lt;anonymous@15:85&gt;](<../../entity/connector-store.test.cjs.md#s-bee65b652add054a>) — [electron/domains/entity/connector-store.test.cjs:185](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L185>)
- [WorldViewRepository.deleteConnection](<WorldViewRepository.cjs.md#s-d80b86147b2451c3>) — [electron/domains/worldview/repositories/WorldViewRepository.cjs:67](<../../../../../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L67>)

Unresolved / external call sites: 1.

- withWorldViewMutation — signature-only-candidate; [electron/domains/worldview/repositories/legacy-connection-store.cjs:148](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L148>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:149](<../../../../../../../../electron/backend-identity.test.cjs#L149>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:91](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L91>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:184](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L184>) — static-call-site; coverage not established.
- [electron/domains/entity/connector-store.test.cjs:185](<../../../../../../../../electron/domains/entity/connector-store.test.cjs#L185>) — static-call-site; coverage not established.

<a id="s-0d22f786e1e5f769"></a>

## deleteConnector.removeRelationship

[electron/domains/worldview/repositories/legacy-connection-store.cjs:148](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L148>) · FunctionExpression · production · [WorldView domain aggregate](<../../../../../../modules/worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [deleteConnector](<legacy-connection-store.cjs.md#s-9cb04994d0a23af7>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [connectorPath](<legacy-connection-store.cjs.md#s-cf9d4412174455f8>) — [electron/domains/worldview/repositories/legacy-connection-store.cjs:149](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L149>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- fs.unlink — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/legacy-connection-store.cjs:151](<../../../../../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L151>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
