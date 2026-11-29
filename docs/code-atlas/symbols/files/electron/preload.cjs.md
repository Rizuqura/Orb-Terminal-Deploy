# electron/preload.cjs: symbols

[Atlas](<../../../README.md>) / [Electron composition and IPC security](<../../../modules/desktop.md>) / [electron/preload.cjs:1](<../../../../../electron/preload.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>) (Module)
- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) (FunctionDeclaration)
- [getSnapshot](<preload.cjs.md#s-097ee40a6af39d3e>) (ArrowFunction)
- [rescan](<preload.cjs.md#s-0254a521c34bfae8>) (ArrowFunction)
- [selectFolder](<preload.cjs.md#s-80a9704cf09287cd>) (ArrowFunction)
- [read](<preload.cjs.md#s-8f321cd7e4137107>) (ArrowFunction)
- [saveMarkdown](<preload.cjs.md#s-d4d29a2864c34bc2>) (ArrowFunction)
- [readPdf](<preload.cjs.md#s-d3bdfdff874fdc49>) (ArrowFunction)
- [search](<preload.cjs.md#s-19d0c6fd258f160e>) (ArrowFunction)
- [request](<preload.cjs.md#s-bd772dc088a23dfe>) (ArrowFunction)
- [getState](<preload.cjs.md#s-03362e45ccc73bba>) (ArrowFunction)
- [create](<preload.cjs.md#s-1d28a47e3a216807>) (ArrowFunction)
- [rename](<preload.cjs.md#s-51fc524ff4795a37>) (ArrowFunction)
- [delete](<preload.cjs.md#s-9c73ad484b78cb4b>) (ArrowFunction)
- [setAssignments](<preload.cjs.md#s-716810df6e00b293>) (ArrowFunction)
- [suggestions](<preload.cjs.md#s-be5f055d8d84abce>) (ArrowFunction)
- [reattach](<preload.cjs.md#s-e3632a8d202837f4>) (ArrowFunction)
- [deleteAgent](<preload.cjs.md#s-63e11b66c4af4a71>) (ArrowFunction)
- [clearEntityAgentChat](<preload.cjs.md#s-b5bc215f14927261>) (ArrowFunction)
- [listEntityAgents](<preload.cjs.md#s-0beaf065755fc49a>) (ArrowFunction)
- [assignEntityAgent](<preload.cjs.md#s-c5bacc266d0968e1>) (ArrowFunction)
- [removeEntityAgent](<preload.cjs.md#s-db01bf6e3be74095>) (ArrowFunction)
- [openEntityAgent](<preload.cjs.md#s-ea0aa06c24635de7>) (ArrowFunction)
- [retrieveEntityAgentKnowledge](<preload.cjs.md#s-758131e416f836d9>) (ArrowFunction)
- [sendEntityAgent](<preload.cjs.md#s-2f2bcfe9067ea36a>) (ArrowFunction)
- [connectCredential](<preload.cjs.md#s-a339734a80a1977b>) (ArrowFunction)
- [providedModels](<preload.cjs.md#s-ada58f8b5f9453ed>) (ArrowFunction)
- [modelFavorites](<preload.cjs.md#s-6a70de7385865e95>) (ArrowFunction)
- [frontOfficeState](<preload.cjs.md#s-b49096f943864c7e>) (ArrowFunction)
- [frontOfficeConfig](<preload.cjs.md#s-f674a047a7adfe1c>) (ArrowFunction)
- [frontOfficeRefresh](<preload.cjs.md#s-b19fb52799f4b086>) (ArrowFunction)
- [frontOfficeOverride](<preload.cjs.md#s-8961837e5331089c>) (ArrowFunction)
- [frontOfficeEvidence](<preload.cjs.md#s-f3c6937d82c47d47>) (ArrowFunction)
- [frontOfficeFavorite](<preload.cjs.md#s-2c46e9654e0966ca>) (ArrowFunction)
- [frontOfficeHealth](<preload.cjs.md#s-aca801c67a4d92b0>) (ArrowFunction)
- [frontOfficeList](<preload.cjs.md#s-7a4ce0c82d7ecf82>) (ArrowFunction)
- [frontOfficeRead](<preload.cjs.md#s-fa55d7f34cfe516d>) (ArrowFunction)
- [frontOfficeCreate](<preload.cjs.md#s-99c1df7f495428fc>) (ArrowFunction)
- [frontOfficeDelete](<preload.cjs.md#s-6e853af5e89ad3b5>) (ArrowFunction)
- [frontOfficeExport](<preload.cjs.md#s-83a939a51a224d5b>) (ArrowFunction)
- [frontOfficeChat](<preload.cjs.md#s-4b194937a3697494>) (ArrowFunction)
- [onFrontOfficeEvent](<preload.cjs.md#s-ce2acfcb3655a639>) (ArrowFunction)
- [onFrontOfficeEvent.listener](<preload.cjs.md#s-ee4388cb1c50466f>) (ArrowFunction)
- [onFrontOfficeEvent.&lt;anonymous@114:14&gt;](<preload.cjs.md#s-17cdddf88c5b415e>) (ArrowFunction)
- [providerUsage](<preload.cjs.md#s-706b1f2f6810ec0a>) (ArrowFunction)
- [openRouterUsage](<preload.cjs.md#s-939677ffc502f616>) (ArrowFunction)
- [onUsageChanged](<preload.cjs.md#s-a973e671bf4a27a8>) (ArrowFunction)
- [onUsageChanged.listener](<preload.cjs.md#s-759153ec120c473e>) (ArrowFunction)
- [onUsageChanged.&lt;anonymous@121:14&gt;](<preload.cjs.md#s-efeb6cfcc9d46531>) (ArrowFunction)
- [getAgent](<preload.cjs.md#s-40349ae3e32301b7>) (ArrowFunction)
- [listAgents](<preload.cjs.md#s-e3f6cb581538ffe4>) (ArrowFunction)
- [createAgent](<preload.cjs.md#s-0baedb2f15bc84df>) (ArrowFunction)
- [getVaultIdentity](<preload.cjs.md#s-7d8cdaf328292b9c>) (ArrowFunction)
- [saveAgentConstruction](<preload.cjs.md#s-a27ff3f204790948>) (ArrowFunction)
- [previewConstructionBox](<preload.cjs.md#s-3b684ee0c53d91bc>) (ArrowFunction)
- [listConstructionFiles](<preload.cjs.md#s-c0c488a4806c324a>) (ArrowFunction)
- [previewConstructionFile](<preload.cjs.md#s-34963372b628d0cc>) (ArrowFunction)
- [proposeKnowledge](<preload.cjs.md#s-451d8e0f49258c0b>) (ArrowFunction)
- [retrieveKnowledge](<preload.cjs.md#s-74711f9e03dab405>) (ArrowFunction)
- [saveAgent](<preload.cjs.md#s-6a6ccadbb2aabbf4>) (ArrowFunction)
- [chooseAgentAvatar](<preload.cjs.md#s-db145d7e6dc44735>) (ArrowFunction)
- [chooseAgentBackdrop](<preload.cjs.md#s-5e8cfa6eab53936f>) (ArrowFunction)
- [previewBoxSelection](<preload.cjs.md#s-100ef123af4b0d02>) (ArrowFunction)
- [inspectContextBox](<preload.cjs.md#s-406bf21beac8c600>) (ArrowFunction)
- [editContextBox](<preload.cjs.md#s-7ec0ee7b6f4613d7>) (ArrowFunction)
- [switchContextBox](<preload.cjs.md#s-f35607b2d2f4d019>) (ArrowFunction)
- [listContextBoxes](<preload.cjs.md#s-ab2925fc8150a00a>) (ArrowFunction)
- [saveContextBox](<preload.cjs.md#s-196626992ec3d0eb>) (ArrowFunction)
- [renameContextBox](<preload.cjs.md#s-010cc0a6791d64e1>) (ArrowFunction)
- [checkConversation](<preload.cjs.md#s-ed6887580fea1603>) (ArrowFunction)
- [pullModel](<preload.cjs.md#s-00f84468ba06ba10>) (ArrowFunction)
- [pullStatus](<preload.cjs.md#s-0251cd810bc83302>) (ArrowFunction)
- [cancelPull](<preload.cjs.md#s-f567037a3dd2ca5a>) (ArrowFunction)
- [onPull](<preload.cjs.md#s-85a3b1a63f6dee53>) (ArrowFunction)
- [onPull.listener](<preload.cjs.md#s-1826fc74284c63e9>) (ArrowFunction)
- [onPull.&lt;anonymous@154:14&gt;](<preload.cjs.md#s-2f76b57b00e887b5>) (ArrowFunction)
- [handshake](<preload.cjs.md#s-ba9d6cca7312905e>) (ArrowFunction)
- [models](<preload.cjs.md#s-220de116ef98be38>) (ArrowFunction)
- [checkRemoteModel](<preload.cjs.md#s-fcd9c186adbae31c>) (ArrowFunction)
- [stopModelChecks](<preload.cjs.md#s-a596d018b93c8593>) (ArrowFunction)
- [checkNvidiaModel](<preload.cjs.md#s-ed574f6014a93335>) (ArrowFunction)
- [settings](<preload.cjs.md#s-abbaa3bd66fa4bee>) (ArrowFunction)
- [saveCredential](<preload.cjs.md#s-07adb678f2f277ef>) (ArrowFunction)
- [removeCredential](<preload.cjs.md#s-d28889366d069fe3>) (ArrowFunction)
- [context](<preload.cjs.md#s-5f94654e9e765c2c>) (ArrowFunction)
- [listConversations](<preload.cjs.md#s-946020acf5c0df4a>) (ArrowFunction)
- [createConversation](<preload.cjs.md#s-b9452c7a540bf07a>) (ArrowFunction)
- [renameConversation](<preload.cjs.md#s-132f681d30660566>) (ArrowFunction)
- [deleteConversation](<preload.cjs.md#s-218ee78769ec8bc5>) (ArrowFunction)
- [deleteMessage](<preload.cjs.md#s-f6c02d67e66ba21b>) (ArrowFunction)
- [clearConversations](<preload.cjs.md#s-975a585a455a5ae4>) (ArrowFunction)
- [resumeConversation](<preload.cjs.md#s-9d317280feec49c6>) (ArrowFunction)
- [gatewayActivity](<preload.cjs.md#s-c8c25fea3a7e37fa>) (ArrowFunction)
- [refreshSource](<preload.cjs.md#s-31cae3667dc1fe8a>) (ArrowFunction)
- [onEvent](<preload.cjs.md#s-9e9324773e932ffc>) (ArrowFunction)
- [onEvent.listener](<preload.cjs.md#s-e02ad531055ba33c>) (ArrowFunction)
- [onEvent.&lt;anonymous@177:14&gt;](<preload.cjs.md#s-23136e201a4cc3f9>) (ArrowFunction)
- [getStatus](<preload.cjs.md#s-bfddeb7c435f0d41>) (ArrowFunction)
- [listModels](<preload.cjs.md#s-9f5df0e571db504f>) (ArrowFunction)
- [testModel](<preload.cjs.md#s-d6c9b3e817490be0>) (ArrowFunction)
- [chat](<preload.cjs.md#s-41931625a8cde4b4>) (ArrowFunction)
- [cancel](<preload.cjs.md#s-56df37dfde95648a>) (ArrowFunction)

<a id="s-9a713cb8fe9d7cd8"></a>

## electron/preload.cjs

[electron/preload.cjs:1](<../../../../../electron/preload.cjs#L1>) · Module · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- require — module-loader; [electron/preload.cjs:1](<../../../../../electron/preload.cjs#L1>)
- contextBridge.exposeInMainWorld — external-or-dynamic-dispatch; [electron/preload.cjs:15](<../../../../../electron/preload.cjs#L15>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d0e6ec869ea04381"></a>

## invokeModel

[electron/preload.cjs:3](<../../../../../electron/preload.cjs#L3>) · FunctionDeclaration · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| channel | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [deleteAgent](<preload.cjs.md#s-63e11b66c4af4a71>) — [electron/preload.cjs:81](<../../../../../electron/preload.cjs#L81>)
- [clearEntityAgentChat](<preload.cjs.md#s-b5bc215f14927261>) — [electron/preload.cjs:83](<../../../../../electron/preload.cjs#L83>)
- [listEntityAgents](<preload.cjs.md#s-0beaf065755fc49a>) — [electron/preload.cjs:84](<../../../../../electron/preload.cjs#L84>)
- [assignEntityAgent](<preload.cjs.md#s-c5bacc266d0968e1>) — [electron/preload.cjs:85](<../../../../../electron/preload.cjs#L85>)
- [removeEntityAgent](<preload.cjs.md#s-db01bf6e3be74095>) — [electron/preload.cjs:86](<../../../../../electron/preload.cjs#L86>)
- [openEntityAgent](<preload.cjs.md#s-ea0aa06c24635de7>) — [electron/preload.cjs:87](<../../../../../electron/preload.cjs#L87>)
- [retrieveEntityAgentKnowledge](<preload.cjs.md#s-758131e416f836d9>) — [electron/preload.cjs:89](<../../../../../electron/preload.cjs#L89>)
- [sendEntityAgent](<preload.cjs.md#s-2f2bcfe9067ea36a>) — [electron/preload.cjs:90](<../../../../../electron/preload.cjs#L90>)
- [connectCredential](<preload.cjs.md#s-a339734a80a1977b>) — [electron/preload.cjs:91](<../../../../../electron/preload.cjs#L91>)
- [providedModels](<preload.cjs.md#s-ada58f8b5f9453ed>) — [electron/preload.cjs:92](<../../../../../electron/preload.cjs#L92>)
- [modelFavorites](<preload.cjs.md#s-6a70de7385865e95>) — [electron/preload.cjs:93](<../../../../../electron/preload.cjs#L93>)
- [frontOfficeState](<preload.cjs.md#s-b49096f943864c7e>) — [electron/preload.cjs:94](<../../../../../electron/preload.cjs#L94>)
- [frontOfficeConfig](<preload.cjs.md#s-f674a047a7adfe1c>) — [electron/preload.cjs:95](<../../../../../electron/preload.cjs#L95>)
- [frontOfficeRefresh](<preload.cjs.md#s-b19fb52799f4b086>) — [electron/preload.cjs:97](<../../../../../electron/preload.cjs#L97>)
- [frontOfficeOverride](<preload.cjs.md#s-8961837e5331089c>) — [electron/preload.cjs:99](<../../../../../electron/preload.cjs#L99>)
- [frontOfficeEvidence](<preload.cjs.md#s-f3c6937d82c47d47>) — [electron/preload.cjs:101](<../../../../../electron/preload.cjs#L101>)
- [frontOfficeFavorite](<preload.cjs.md#s-2c46e9654e0966ca>) — [electron/preload.cjs:103](<../../../../../electron/preload.cjs#L103>)
- [frontOfficeHealth](<preload.cjs.md#s-aca801c67a4d92b0>) — [electron/preload.cjs:104](<../../../../../electron/preload.cjs#L104>)
- [frontOfficeList](<preload.cjs.md#s-7a4ce0c82d7ecf82>) — [electron/preload.cjs:105](<../../../../../electron/preload.cjs#L105>)
- [frontOfficeRead](<preload.cjs.md#s-fa55d7f34cfe516d>) — [electron/preload.cjs:106](<../../../../../electron/preload.cjs#L106>)
- [frontOfficeCreate](<preload.cjs.md#s-99c1df7f495428fc>) — [electron/preload.cjs:107](<../../../../../electron/preload.cjs#L107>)
- [frontOfficeDelete](<preload.cjs.md#s-6e853af5e89ad3b5>) — [electron/preload.cjs:108](<../../../../../electron/preload.cjs#L108>)
- [frontOfficeExport](<preload.cjs.md#s-83a939a51a224d5b>) — [electron/preload.cjs:109](<../../../../../electron/preload.cjs#L109>)
- [frontOfficeChat](<preload.cjs.md#s-4b194937a3697494>) — [electron/preload.cjs:110](<../../../../../electron/preload.cjs#L110>)
- [providerUsage](<preload.cjs.md#s-706b1f2f6810ec0a>) — [electron/preload.cjs:116](<../../../../../electron/preload.cjs#L116>)
- [openRouterUsage](<preload.cjs.md#s-939677ffc502f616>) — [electron/preload.cjs:117](<../../../../../electron/preload.cjs#L117>)
- [getAgent](<preload.cjs.md#s-40349ae3e32301b7>) — [electron/preload.cjs:123](<../../../../../electron/preload.cjs#L123>)
- [listAgents](<preload.cjs.md#s-e3f6cb581538ffe4>) — [electron/preload.cjs:124](<../../../../../electron/preload.cjs#L124>)
- [createAgent](<preload.cjs.md#s-0baedb2f15bc84df>) — [electron/preload.cjs:125](<../../../../../electron/preload.cjs#L125>)
- [getVaultIdentity](<preload.cjs.md#s-7d8cdaf328292b9c>) — [electron/preload.cjs:126](<../../../../../electron/preload.cjs#L126>)
- [saveAgentConstruction](<preload.cjs.md#s-a27ff3f204790948>) — [electron/preload.cjs:128](<../../../../../electron/preload.cjs#L128>)
- [previewConstructionBox](<preload.cjs.md#s-3b684ee0c53d91bc>) — [electron/preload.cjs:130](<../../../../../electron/preload.cjs#L130>)
- [listConstructionFiles](<preload.cjs.md#s-c0c488a4806c324a>) — [electron/preload.cjs:131](<../../../../../electron/preload.cjs#L131>)
- [previewConstructionFile](<preload.cjs.md#s-34963372b628d0cc>) — [electron/preload.cjs:133](<../../../../../electron/preload.cjs#L133>)
- [proposeKnowledge](<preload.cjs.md#s-451d8e0f49258c0b>) — [electron/preload.cjs:134](<../../../../../electron/preload.cjs#L134>)
- [retrieveKnowledge](<preload.cjs.md#s-74711f9e03dab405>) — [electron/preload.cjs:135](<../../../../../electron/preload.cjs#L135>)
- [saveAgent](<preload.cjs.md#s-6a6ccadbb2aabbf4>) — [electron/preload.cjs:136](<../../../../../electron/preload.cjs#L136>)
- [chooseAgentAvatar](<preload.cjs.md#s-db145d7e6dc44735>) — [electron/preload.cjs:137](<../../../../../electron/preload.cjs#L137>)
- [chooseAgentBackdrop](<preload.cjs.md#s-5e8cfa6eab53936f>) — [electron/preload.cjs:138](<../../../../../electron/preload.cjs#L138>)
- [previewBoxSelection](<preload.cjs.md#s-100ef123af4b0d02>) — [electron/preload.cjs:140](<../../../../../electron/preload.cjs#L140>)
- [inspectContextBox](<preload.cjs.md#s-406bf21beac8c600>) — [electron/preload.cjs:141](<../../../../../electron/preload.cjs#L141>)
- [editContextBox](<preload.cjs.md#s-7ec0ee7b6f4613d7>) — [electron/preload.cjs:142](<../../../../../electron/preload.cjs#L142>)
- [switchContextBox](<preload.cjs.md#s-f35607b2d2f4d019>) — [electron/preload.cjs:143](<../../../../../electron/preload.cjs#L143>)
- [listContextBoxes](<preload.cjs.md#s-ab2925fc8150a00a>) — [electron/preload.cjs:144](<../../../../../electron/preload.cjs#L144>)
- [saveContextBox](<preload.cjs.md#s-196626992ec3d0eb>) — [electron/preload.cjs:145](<../../../../../electron/preload.cjs#L145>)
- [renameContextBox](<preload.cjs.md#s-010cc0a6791d64e1>) — [electron/preload.cjs:146](<../../../../../electron/preload.cjs#L146>)
- [checkConversation](<preload.cjs.md#s-ed6887580fea1603>) — [electron/preload.cjs:147](<../../../../../electron/preload.cjs#L147>)
- [pullModel](<preload.cjs.md#s-00f84468ba06ba10>) — [electron/preload.cjs:148](<../../../../../electron/preload.cjs#L148>)
- [pullStatus](<preload.cjs.md#s-0251cd810bc83302>) — [electron/preload.cjs:149](<../../../../../electron/preload.cjs#L149>)
- [cancelPull](<preload.cjs.md#s-f567037a3dd2ca5a>) — [electron/preload.cjs:150](<../../../../../electron/preload.cjs#L150>)
- [models](<preload.cjs.md#s-220de116ef98be38>) — [electron/preload.cjs:157](<../../../../../electron/preload.cjs#L157>)
- [checkRemoteModel](<preload.cjs.md#s-fcd9c186adbae31c>) — [electron/preload.cjs:158](<../../../../../electron/preload.cjs#L158>)
- [stopModelChecks](<preload.cjs.md#s-a596d018b93c8593>) — [electron/preload.cjs:159](<../../../../../electron/preload.cjs#L159>)
- [checkNvidiaModel](<preload.cjs.md#s-ed574f6014a93335>) — [electron/preload.cjs:160](<../../../../../electron/preload.cjs#L160>)
- [settings](<preload.cjs.md#s-abbaa3bd66fa4bee>) — [electron/preload.cjs:161](<../../../../../electron/preload.cjs#L161>)
- [saveCredential](<preload.cjs.md#s-07adb678f2f277ef>) — [electron/preload.cjs:162](<../../../../../electron/preload.cjs#L162>)
- [removeCredential](<preload.cjs.md#s-d28889366d069fe3>) — [electron/preload.cjs:163](<../../../../../electron/preload.cjs#L163>)
- [context](<preload.cjs.md#s-5f94654e9e765c2c>) — [electron/preload.cjs:164](<../../../../../electron/preload.cjs#L164>)
- [listConversations](<preload.cjs.md#s-946020acf5c0df4a>) — [electron/preload.cjs:165](<../../../../../electron/preload.cjs#L165>)
- [createConversation](<preload.cjs.md#s-b9452c7a540bf07a>) — [electron/preload.cjs:166](<../../../../../electron/preload.cjs#L166>)
- [renameConversation](<preload.cjs.md#s-132f681d30660566>) — [electron/preload.cjs:167](<../../../../../electron/preload.cjs#L167>)
- [deleteConversation](<preload.cjs.md#s-218ee78769ec8bc5>) — [electron/preload.cjs:168](<../../../../../electron/preload.cjs#L168>)
- [deleteMessage](<preload.cjs.md#s-f6c02d67e66ba21b>) — [electron/preload.cjs:169](<../../../../../electron/preload.cjs#L169>)
- [clearConversations](<preload.cjs.md#s-975a585a455a5ae4>) — [electron/preload.cjs:170](<../../../../../electron/preload.cjs#L170>)
- [resumeConversation](<preload.cjs.md#s-9d317280feec49c6>) — [electron/preload.cjs:171](<../../../../../electron/preload.cjs#L171>)
- [gatewayActivity](<preload.cjs.md#s-c8c25fea3a7e37fa>) — [electron/preload.cjs:172](<../../../../../electron/preload.cjs#L172>)
- [refreshSource](<preload.cjs.md#s-31cae3667dc1fe8a>) — [electron/preload.cjs:173](<../../../../../electron/preload.cjs#L173>)
- [getStatus](<preload.cjs.md#s-bfddeb7c435f0d41>) — [electron/preload.cjs:179](<../../../../../electron/preload.cjs#L179>)
- [listModels](<preload.cjs.md#s-9f5df0e571db504f>) — [electron/preload.cjs:180](<../../../../../electron/preload.cjs#L180>)
- [testModel](<preload.cjs.md#s-d6c9b3e817490be0>) — [electron/preload.cjs:181](<../../../../../electron/preload.cjs#L181>)
- [chat](<preload.cjs.md#s-41931625a8cde4b4>) — [electron/preload.cjs:182](<../../../../../electron/preload.cjs#L182>)
- [cancel](<preload.cjs.md#s-56df37dfde95648a>) — [electron/preload.cjs:183](<../../../../../electron/preload.cjs#L183>)

Unresolved / external call sites: 2.

- ipcRenderer.invoke — external-or-dynamic-dispatch; [electron/preload.cjs:4](<../../../../../electron/preload.cjs#L4>)
- Error — external-or-dynamic-dispatch; [electron/preload.cjs:6](<../../../../../electron/preload.cjs#L6>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-097ee40a6af39d3e"></a>

## getSnapshot

[electron/preload.cjs:19](<../../../../../electron/preload.cjs#L19>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.invoke — external-or-dynamic-dispatch; [electron/preload.cjs:19](<../../../../../electron/preload.cjs#L19>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0254a521c34bfae8"></a>

## rescan

[electron/preload.cjs:20](<../../../../../electron/preload.cjs#L20>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.invoke — external-or-dynamic-dispatch; [electron/preload.cjs:20](<../../../../../electron/preload.cjs#L20>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-80a9704cf09287cd"></a>

## selectFolder

[electron/preload.cjs:21](<../../../../../electron/preload.cjs#L21>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.invoke — external-or-dynamic-dispatch; [electron/preload.cjs:21](<../../../../../electron/preload.cjs#L21>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8f321cd7e4137107"></a>

## read

[electron/preload.cjs:22](<../../../../../electron/preload.cjs#L22>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| relativePath | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.invoke — external-or-dynamic-dispatch; [electron/preload.cjs:22](<../../../../../electron/preload.cjs#L22>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d4d29a2864c34bc2"></a>

## saveMarkdown

[electron/preload.cjs:23](<../../../../../electron/preload.cjs#L23>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- ipcRenderer.invoke — external-or-dynamic-dispatch; [electron/preload.cjs:24](<../../../../../electron/preload.cjs#L24>)
- Error — external-or-dynamic-dispatch; [electron/preload.cjs:26](<../../../../../electron/preload.cjs#L26>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d3bdfdff874fdc49"></a>

## readPdf

[electron/preload.cjs:29](<../../../../../electron/preload.cjs#L29>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| relativePath | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.invoke — external-or-dynamic-dispatch; [electron/preload.cjs:30](<../../../../../electron/preload.cjs#L30>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-19d0c6fd258f160e"></a>

## search

[electron/preload.cjs:31](<../../../../../electron/preload.cjs#L31>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| query | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.invoke — external-or-dynamic-dispatch; [electron/preload.cjs:31](<../../../../../electron/preload.cjs#L31>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-bd772dc088a23dfe"></a>

## request

[electron/preload.cjs:35](<../../../../../electron/preload.cjs#L35>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

Invokes guarded WorldView metadata or read-only preview operations and surfaces storage/validation failures.

Purpose evidence: jsdoc.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| operation | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- &#91; "load", "knowledge-note", "connector-create", "connector-update", "connector-delete", "save", "delete", "list", "assign", "unassign", "reveal", "knowledge-load", "identity-status — external-or-dynamic-dispatch; [electron/preload.cjs:37](<../../../../../electron/preload.cjs#L37>)
- Error — external-or-dynamic-dispatch; [electron/preload.cjs:62](<../../../../../electron/preload.cjs#L62>)
- ipcRenderer.invoke — external-or-dynamic-dispatch; [electron/preload.cjs:63](<../../../../../electron/preload.cjs#L63>)
- Error — external-or-dynamic-dispatch; [electron/preload.cjs:65](<../../../../../electron/preload.cjs#L65>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-03362e45ccc73bba"></a>

## getState

[electron/preload.cjs:70](<../../../../../electron/preload.cjs#L70>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.invoke — external-or-dynamic-dispatch; [electron/preload.cjs:70](<../../../../../electron/preload.cjs#L70>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-1d28a47e3a216807"></a>

## create

[electron/preload.cjs:71](<../../../../../electron/preload.cjs#L71>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| name | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.invoke — external-or-dynamic-dispatch; [electron/preload.cjs:71](<../../../../../electron/preload.cjs#L71>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-51fc524ff4795a37"></a>

## rename

[electron/preload.cjs:72](<../../../../../electron/preload.cjs#L72>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | any | compiler-inferred | required |
| name | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.invoke — external-or-dynamic-dispatch; [electron/preload.cjs:72](<../../../../../electron/preload.cjs#L72>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9c73ad484b78cb4b"></a>

## delete

[electron/preload.cjs:73](<../../../../../electron/preload.cjs#L73>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.invoke — external-or-dynamic-dispatch; [electron/preload.cjs:73](<../../../../../electron/preload.cjs#L73>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-716810df6e00b293"></a>

## setAssignments

[electron/preload.cjs:74](<../../../../../electron/preload.cjs#L74>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| paths | any | compiler-inferred | required |
| stationId | any | compiler-inferred | required |
| assigned | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.invoke — external-or-dynamic-dispatch; [electron/preload.cjs:75](<../../../../../electron/preload.cjs#L75>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-be5f055d8d84abce"></a>

## suggestions

[electron/preload.cjs:76](<../../../../../electron/preload.cjs#L76>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.invoke — external-or-dynamic-dispatch; [electron/preload.cjs:76](<../../../../../electron/preload.cjs#L76>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e3632a8d202837f4"></a>

## reattach

[electron/preload.cjs:77](<../../../../../electron/preload.cjs#L77>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| fromPath | any | compiler-inferred | required |
| toPath | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.invoke — external-or-dynamic-dispatch; [electron/preload.cjs:78](<../../../../../electron/preload.cjs#L78>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-63e11b66c4af4a71"></a>

## deleteAgent

[electron/preload.cjs:81](<../../../../../electron/preload.cjs#L81>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:81](<../../../../../electron/preload.cjs#L81>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b5bc215f14927261"></a>

## clearEntityAgentChat

[electron/preload.cjs:82](<../../../../../electron/preload.cjs#L82>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:83](<../../../../../electron/preload.cjs#L83>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0beaf065755fc49a"></a>

## listEntityAgents

[electron/preload.cjs:84](<../../../../../electron/preload.cjs#L84>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:84](<../../../../../electron/preload.cjs#L84>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c5bacc266d0968e1"></a>

## assignEntityAgent

[electron/preload.cjs:85](<../../../../../electron/preload.cjs#L85>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:85](<../../../../../electron/preload.cjs#L85>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-db01bf6e3be74095"></a>

## removeEntityAgent

[electron/preload.cjs:86](<../../../../../electron/preload.cjs#L86>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:86](<../../../../../electron/preload.cjs#L86>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ea0aa06c24635de7"></a>

## openEntityAgent

[electron/preload.cjs:87](<../../../../../electron/preload.cjs#L87>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:87](<../../../../../electron/preload.cjs#L87>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-758131e416f836d9"></a>

## retrieveEntityAgentKnowledge

[electron/preload.cjs:88](<../../../../../electron/preload.cjs#L88>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:89](<../../../../../electron/preload.cjs#L89>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2f2bcfe9067ea36a"></a>

## sendEntityAgent

[electron/preload.cjs:90](<../../../../../electron/preload.cjs#L90>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:90](<../../../../../electron/preload.cjs#L90>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a339734a80a1977b"></a>

## connectCredential

[electron/preload.cjs:91](<../../../../../electron/preload.cjs#L91>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:91](<../../../../../electron/preload.cjs#L91>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ada58f8b5f9453ed"></a>

## providedModels

[electron/preload.cjs:92](<../../../../../electron/preload.cjs#L92>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:92](<../../../../../electron/preload.cjs#L92>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6a70de7385865e95"></a>

## modelFavorites

[electron/preload.cjs:93](<../../../../../electron/preload.cjs#L93>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:93](<../../../../../electron/preload.cjs#L93>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b49096f943864c7e"></a>

## frontOfficeState

[electron/preload.cjs:94](<../../../../../electron/preload.cjs#L94>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| task | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:94](<../../../../../electron/preload.cjs#L94>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f674a047a7adfe1c"></a>

## frontOfficeConfig

[electron/preload.cjs:95](<../../../../../electron/preload.cjs#L95>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:95](<../../../../../electron/preload.cjs#L95>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b19fb52799f4b086"></a>

## frontOfficeRefresh

[electron/preload.cjs:96](<../../../../../electron/preload.cjs#L96>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| provider | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:97](<../../../../../electron/preload.cjs#L97>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8961837e5331089c"></a>

## frontOfficeOverride

[electron/preload.cjs:98](<../../../../../electron/preload.cjs#L98>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:99](<../../../../../electron/preload.cjs#L99>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f3c6937d82c47d47"></a>

## frontOfficeEvidence

[electron/preload.cjs:100](<../../../../../electron/preload.cjs#L100>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:101](<../../../../../electron/preload.cjs#L101>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2c46e9654e0966ca"></a>

## frontOfficeFavorite

[electron/preload.cjs:102](<../../../../../electron/preload.cjs#L102>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:103](<../../../../../electron/preload.cjs#L103>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-aca801c67a4d92b0"></a>

## frontOfficeHealth

[electron/preload.cjs:104](<../../../../../electron/preload.cjs#L104>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:104](<../../../../../electron/preload.cjs#L104>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7a4ce0c82d7ecf82"></a>

## frontOfficeList

[electron/preload.cjs:105](<../../../../../electron/preload.cjs#L105>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:105](<../../../../../electron/preload.cjs#L105>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-fa55d7f34cfe516d"></a>

## frontOfficeRead

[electron/preload.cjs:106](<../../../../../electron/preload.cjs#L106>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:106](<../../../../../electron/preload.cjs#L106>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-99c1df7f495428fc"></a>

## frontOfficeCreate

[electron/preload.cjs:107](<../../../../../electron/preload.cjs#L107>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:107](<../../../../../electron/preload.cjs#L107>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6e853af5e89ad3b5"></a>

## frontOfficeDelete

[electron/preload.cjs:108](<../../../../../electron/preload.cjs#L108>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:108](<../../../../../electron/preload.cjs#L108>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-83a939a51a224d5b"></a>

## frontOfficeExport

[electron/preload.cjs:109](<../../../../../electron/preload.cjs#L109>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| format | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:109](<../../../../../electron/preload.cjs#L109>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-4b194937a3697494"></a>

## frontOfficeChat

[electron/preload.cjs:110](<../../../../../electron/preload.cjs#L110>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:110](<../../../../../electron/preload.cjs#L110>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ce2acfcb3655a639"></a>

## onFrontOfficeEvent

[electron/preload.cjs:111](<../../../../../electron/preload.cjs#L111>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| callback | any | compiler-inferred | required |

Returns: () =&gt; any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.on — external-or-dynamic-dispatch; [electron/preload.cjs:113](<../../../../../electron/preload.cjs#L113>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ee4388cb1c50466f"></a>

## onFrontOfficeEvent.listener

[electron/preload.cjs:112](<../../../../../electron/preload.cjs#L112>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [onFrontOfficeEvent](<preload.cjs.md#s-ce2acfcb3655a639>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| _ | any | compiler-inferred | required |
| value | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- callback — external-or-dynamic-dispatch; [electron/preload.cjs:112](<../../../../../electron/preload.cjs#L112>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-17cdddf88c5b415e"></a>

## onFrontOfficeEvent.&lt;anonymous@114:14&gt;

[electron/preload.cjs:114](<../../../../../electron/preload.cjs#L114>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [onFrontOfficeEvent](<preload.cjs.md#s-ce2acfcb3655a639>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.removeListener — external-or-dynamic-dispatch; [electron/preload.cjs:114](<../../../../../electron/preload.cjs#L114>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-706b1f2f6810ec0a"></a>

## providerUsage

[electron/preload.cjs:116](<../../../../../electron/preload.cjs#L116>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:116](<../../../../../electron/preload.cjs#L116>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-939677ffc502f616"></a>

## openRouterUsage

[electron/preload.cjs:117](<../../../../../electron/preload.cjs#L117>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:117](<../../../../../electron/preload.cjs#L117>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a973e671bf4a27a8"></a>

## onUsageChanged

[electron/preload.cjs:118](<../../../../../electron/preload.cjs#L118>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| callback | any | compiler-inferred | required |

Returns: () =&gt; any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.on — external-or-dynamic-dispatch; [electron/preload.cjs:120](<../../../../../electron/preload.cjs#L120>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-759153ec120c473e"></a>

## onUsageChanged.listener

[electron/preload.cjs:119](<../../../../../electron/preload.cjs#L119>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [onUsageChanged](<preload.cjs.md#s-a973e671bf4a27a8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- callback — external-or-dynamic-dispatch; [electron/preload.cjs:119](<../../../../../electron/preload.cjs#L119>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-efeb6cfcc9d46531"></a>

## onUsageChanged.&lt;anonymous@121:14&gt;

[electron/preload.cjs:121](<../../../../../electron/preload.cjs#L121>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [onUsageChanged](<preload.cjs.md#s-a973e671bf4a27a8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.removeListener — external-or-dynamic-dispatch; [electron/preload.cjs:121](<../../../../../electron/preload.cjs#L121>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-40349ae3e32301b7"></a>

## getAgent

[electron/preload.cjs:123](<../../../../../electron/preload.cjs#L123>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:123](<../../../../../electron/preload.cjs#L123>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e3f6cb581538ffe4"></a>

## listAgents

[electron/preload.cjs:124](<../../../../../electron/preload.cjs#L124>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:124](<../../../../../electron/preload.cjs#L124>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0baedb2f15bc84df"></a>

## createAgent

[electron/preload.cjs:125](<../../../../../electron/preload.cjs#L125>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:125](<../../../../../electron/preload.cjs#L125>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7d8cdaf328292b9c"></a>

## getVaultIdentity

[electron/preload.cjs:126](<../../../../../electron/preload.cjs#L126>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:126](<../../../../../electron/preload.cjs#L126>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a27ff3f204790948"></a>

## saveAgentConstruction

[electron/preload.cjs:127](<../../../../../electron/preload.cjs#L127>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:128](<../../../../../electron/preload.cjs#L128>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3b684ee0c53d91bc"></a>

## previewConstructionBox

[electron/preload.cjs:129](<../../../../../electron/preload.cjs#L129>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:130](<../../../../../electron/preload.cjs#L130>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c0c488a4806c324a"></a>

## listConstructionFiles

[electron/preload.cjs:131](<../../../../../electron/preload.cjs#L131>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:131](<../../../../../electron/preload.cjs#L131>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-34963372b628d0cc"></a>

## previewConstructionFile

[electron/preload.cjs:132](<../../../../../electron/preload.cjs#L132>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:133](<../../../../../electron/preload.cjs#L133>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-451d8e0f49258c0b"></a>

## proposeKnowledge

[electron/preload.cjs:134](<../../../../../electron/preload.cjs#L134>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:134](<../../../../../electron/preload.cjs#L134>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-74711f9e03dab405"></a>

## retrieveKnowledge

[electron/preload.cjs:135](<../../../../../electron/preload.cjs#L135>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:135](<../../../../../electron/preload.cjs#L135>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6a6ccadbb2aabbf4"></a>

## saveAgent

[electron/preload.cjs:136](<../../../../../electron/preload.cjs#L136>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:136](<../../../../../electron/preload.cjs#L136>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-db145d7e6dc44735"></a>

## chooseAgentAvatar

[electron/preload.cjs:137](<../../../../../electron/preload.cjs#L137>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:137](<../../../../../electron/preload.cjs#L137>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-5e8cfa6eab53936f"></a>

## chooseAgentBackdrop

[electron/preload.cjs:138](<../../../../../electron/preload.cjs#L138>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| kind | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:138](<../../../../../electron/preload.cjs#L138>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-100ef123af4b0d02"></a>

## previewBoxSelection

[electron/preload.cjs:139](<../../../../../electron/preload.cjs#L139>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| paths | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:140](<../../../../../electron/preload.cjs#L140>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-406bf21beac8c600"></a>

## inspectContextBox

[electron/preload.cjs:141](<../../../../../electron/preload.cjs#L141>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:141](<../../../../../electron/preload.cjs#L141>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7ec0ee7b6f4613d7"></a>

## editContextBox

[electron/preload.cjs:142](<../../../../../electron/preload.cjs#L142>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:142](<../../../../../electron/preload.cjs#L142>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f35607b2d2f4d019"></a>

## switchContextBox

[electron/preload.cjs:143](<../../../../../electron/preload.cjs#L143>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:143](<../../../../../electron/preload.cjs#L143>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ab2925fc8150a00a"></a>

## listContextBoxes

[electron/preload.cjs:144](<../../../../../electron/preload.cjs#L144>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:144](<../../../../../electron/preload.cjs#L144>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-196626992ec3d0eb"></a>

## saveContextBox

[electron/preload.cjs:145](<../../../../../electron/preload.cjs#L145>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:145](<../../../../../electron/preload.cjs#L145>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-010cc0a6791d64e1"></a>

## renameContextBox

[electron/preload.cjs:146](<../../../../../electron/preload.cjs#L146>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:146](<../../../../../electron/preload.cjs#L146>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ed6887580fea1603"></a>

## checkConversation

[electron/preload.cjs:147](<../../../../../electron/preload.cjs#L147>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:147](<../../../../../electron/preload.cjs#L147>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-00f84468ba06ba10"></a>

## pullModel

[electron/preload.cjs:148](<../../../../../electron/preload.cjs#L148>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| model | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:148](<../../../../../electron/preload.cjs#L148>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0251cd810bc83302"></a>

## pullStatus

[electron/preload.cjs:149](<../../../../../electron/preload.cjs#L149>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:149](<../../../../../electron/preload.cjs#L149>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f567037a3dd2ca5a"></a>

## cancelPull

[electron/preload.cjs:150](<../../../../../electron/preload.cjs#L150>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| model | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:150](<../../../../../electron/preload.cjs#L150>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-85a3b1a63f6dee53"></a>

## onPull

[electron/preload.cjs:151](<../../../../../electron/preload.cjs#L151>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| callback | any | compiler-inferred | required |

Returns: () =&gt; any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.on — external-or-dynamic-dispatch; [electron/preload.cjs:153](<../../../../../electron/preload.cjs#L153>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-1826fc74284c63e9"></a>

## onPull.listener

[electron/preload.cjs:152](<../../../../../electron/preload.cjs#L152>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [onPull](<preload.cjs.md#s-85a3b1a63f6dee53>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| _ | any | compiler-inferred | required |
| value | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- callback — external-or-dynamic-dispatch; [electron/preload.cjs:152](<../../../../../electron/preload.cjs#L152>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2f76b57b00e887b5"></a>

## onPull.&lt;anonymous@154:14&gt;

[electron/preload.cjs:154](<../../../../../electron/preload.cjs#L154>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [onPull](<preload.cjs.md#s-85a3b1a63f6dee53>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.removeListener — external-or-dynamic-dispatch; [electron/preload.cjs:154](<../../../../../electron/preload.cjs#L154>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ba9d6cca7312905e"></a>

## handshake

[electron/preload.cjs:156](<../../../../../electron/preload.cjs#L156>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| version | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.invoke — external-or-dynamic-dispatch; [electron/preload.cjs:156](<../../../../../electron/preload.cjs#L156>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-220de116ef98be38"></a>

## models

[electron/preload.cjs:157](<../../../../../electron/preload.cjs#L157>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:157](<../../../../../electron/preload.cjs#L157>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-fcd9c186adbae31c"></a>

## checkRemoteModel

[electron/preload.cjs:158](<../../../../../electron/preload.cjs#L158>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:158](<../../../../../electron/preload.cjs#L158>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a596d018b93c8593"></a>

## stopModelChecks

[electron/preload.cjs:159](<../../../../../electron/preload.cjs#L159>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:159](<../../../../../electron/preload.cjs#L159>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ed574f6014a93335"></a>

## checkNvidiaModel

[electron/preload.cjs:160](<../../../../../electron/preload.cjs#L160>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| model | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:160](<../../../../../electron/preload.cjs#L160>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-abbaa3bd66fa4bee"></a>

## settings

[electron/preload.cjs:161](<../../../../../electron/preload.cjs#L161>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:161](<../../../../../electron/preload.cjs#L161>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-07adb678f2f277ef"></a>

## saveCredential

[electron/preload.cjs:162](<../../../../../electron/preload.cjs#L162>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:162](<../../../../../electron/preload.cjs#L162>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d28889366d069fe3"></a>

## removeCredential

[electron/preload.cjs:163](<../../../../../electron/preload.cjs#L163>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:163](<../../../../../electron/preload.cjs#L163>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-5f94654e9e765c2c"></a>

## context

[electron/preload.cjs:164](<../../../../../electron/preload.cjs#L164>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:164](<../../../../../electron/preload.cjs#L164>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-946020acf5c0df4a"></a>

## listConversations

[electron/preload.cjs:165](<../../../../../electron/preload.cjs#L165>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:165](<../../../../../electron/preload.cjs#L165>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b9452c7a540bf07a"></a>

## createConversation

[electron/preload.cjs:166](<../../../../../electron/preload.cjs#L166>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:166](<../../../../../electron/preload.cjs#L166>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-132f681d30660566"></a>

## renameConversation

[electron/preload.cjs:167](<../../../../../electron/preload.cjs#L167>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:167](<../../../../../electron/preload.cjs#L167>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-218ee78769ec8bc5"></a>

## deleteConversation

[electron/preload.cjs:168](<../../../../../electron/preload.cjs#L168>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:168](<../../../../../electron/preload.cjs#L168>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f6c02d67e66ba21b"></a>

## deleteMessage

[electron/preload.cjs:169](<../../../../../electron/preload.cjs#L169>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:169](<../../../../../electron/preload.cjs#L169>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-975a585a455a5ae4"></a>

## clearConversations

[electron/preload.cjs:170](<../../../../../electron/preload.cjs#L170>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:170](<../../../../../electron/preload.cjs#L170>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9d317280feec49c6"></a>

## resumeConversation

[electron/preload.cjs:171](<../../../../../electron/preload.cjs#L171>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:171](<../../../../../electron/preload.cjs#L171>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c8c25fea3a7e37fa"></a>

## gatewayActivity

[electron/preload.cjs:172](<../../../../../electron/preload.cjs#L172>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:172](<../../../../../electron/preload.cjs#L172>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-31cae3667dc1fe8a"></a>

## refreshSource

[electron/preload.cjs:173](<../../../../../electron/preload.cjs#L173>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:173](<../../../../../electron/preload.cjs#L173>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9e9324773e932ffc"></a>

## onEvent

[electron/preload.cjs:174](<../../../../../electron/preload.cjs#L174>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| callback | any | compiler-inferred | required |

Returns: () =&gt; any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.on — external-or-dynamic-dispatch; [electron/preload.cjs:176](<../../../../../electron/preload.cjs#L176>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e02ad531055ba33c"></a>

## onEvent.listener

[electron/preload.cjs:175](<../../../../../electron/preload.cjs#L175>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [onEvent](<preload.cjs.md#s-9e9324773e932ffc>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| _ | any | compiler-inferred | required |
| value | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- callback — external-or-dynamic-dispatch; [electron/preload.cjs:175](<../../../../../electron/preload.cjs#L175>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-23136e201a4cc3f9"></a>

## onEvent.&lt;anonymous@177:14&gt;

[electron/preload.cjs:177](<../../../../../electron/preload.cjs#L177>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [onEvent](<preload.cjs.md#s-9e9324773e932ffc>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- ipcRenderer.removeListener — external-or-dynamic-dispatch; [electron/preload.cjs:177](<../../../../../electron/preload.cjs#L177>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-bfddeb7c435f0d41"></a>

## getStatus

[electron/preload.cjs:179](<../../../../../electron/preload.cjs#L179>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:179](<../../../../../electron/preload.cjs#L179>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9f5df0e571db504f"></a>

## listModels

[electron/preload.cjs:180](<../../../../../electron/preload.cjs#L180>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:180](<../../../../../electron/preload.cjs#L180>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d6c9b3e817490be0"></a>

## testModel

[electron/preload.cjs:181](<../../../../../electron/preload.cjs#L181>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| model | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:181](<../../../../../electron/preload.cjs#L181>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-41931625a8cde4b4"></a>

## chat

[electron/preload.cjs:182](<../../../../../electron/preload.cjs#L182>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:182](<../../../../../electron/preload.cjs#L182>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-56df37dfde95648a"></a>

## cancel

[electron/preload.cjs:183](<../../../../../electron/preload.cjs#L183>) · ArrowFunction · production · [Electron composition and IPC security](<../../../modules/desktop.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/preload.cjs](<preload.cjs.md#s-9a713cb8fe9d7cd8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| requestId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invokeModel](<preload.cjs.md#s-d0e6ec869ea04381>) — [electron/preload.cjs:183](<../../../../../electron/preload.cjs#L183>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
