# Cross-boundary TypeScript contracts

[Atlas](<../README.md>) / [All symbols and callers/callees](<../symbols/contracts.md>)

Declares renderer/backend DTOs and public types; declarations do not implement authorization.

Owns: types/. This ownership is editorial; source locations and import edges below are generated facts.

8 source files; 106 callable declarations; 129 contract declarations.

## Entry points and exported symbols

Candidates from compiler export tables and methods on exported classes. Registration, availability, authorization and runtime reachability must be checked separately.

| Symbol | Source | Kind |
| --- | --- | --- |
| [ModelMessage](<../symbols/files/types/ai.ts.md#s-2b936fb712b9f445>) | [types/ai.ts:12](<../../../types/ai.ts#L12>) | TypeAliasDeclaration |
| [ModelRequest](<../symbols/files/types/ai.ts.md#s-a2160509020fe1e7>) | [types/ai.ts:16](<../../../types/ai.ts#L16>) | TypeAliasDeclaration |
| [ModelErrorCode](<../symbols/files/types/ai.ts.md#s-060ce9e7096a9810>) | [types/ai.ts:27](<../../../types/ai.ts#L27>) | TypeAliasDeclaration |
| [ModelRuntimeErrorValue](<../symbols/files/types/ai.ts.md#s-1cca7bac55d14ec7>) | [types/ai.ts:60](<../../../types/ai.ts#L60>) | TypeAliasDeclaration |
| [LocalModel](<../symbols/files/types/ai.ts.md#s-7b424e12b59f5c1e>) | [types/ai.ts:65](<../../../types/ai.ts#L65>) | TypeAliasDeclaration |
| [ModelStatus](<../symbols/files/types/ai.ts.md#s-ee933aaab98b4858>) | [types/ai.ts:78](<../../../types/ai.ts#L78>) | TypeAliasDeclaration |
| [ModelSourceReference](<../symbols/files/types/ai.ts.md#s-d2ad439e67e454d9>) | [types/ai.ts:86](<../../../types/ai.ts#L86>) | TypeAliasDeclaration |
| [ModelAvailableSourceReference](<../symbols/files/types/ai.ts.md#s-9230ff0cab5639d1>) | [types/ai.ts:91](<../../../types/ai.ts#L91>) | TypeAliasDeclaration |
| [ModelResponse](<../symbols/files/types/ai.ts.md#s-ce8979c4f1f6ebda>) | [types/ai.ts:96](<../../../types/ai.ts#L96>) | TypeAliasDeclaration |
| [ContextModelResult](<../symbols/files/types/ai.ts.md#s-c72a217d40a1d913>) | [types/ai.ts:110](<../../../types/ai.ts#L110>) | TypeAliasDeclaration |
| [ModelRunStatus](<../symbols/files/types/ai.ts.md#s-270381847e557d14>) | [types/ai.ts:116](<../../../types/ai.ts#L116>) | TypeAliasDeclaration |
| [ModelRunErrorValue](<../symbols/files/types/ai.ts.md#s-9251901fd3e0b796>) | [types/ai.ts:117](<../../../types/ai.ts#L117>) | TypeAliasDeclaration |
| [ModelRunRecord](<../symbols/files/types/ai.ts.md#s-7680439e71709d98>) | [types/ai.ts:122](<../../../types/ai.ts#L122>) | TypeAliasDeclaration |
| [ModelConnectivityTest](<../symbols/files/types/ai.ts.md#s-f35aadf576d80236>) | [types/ai.ts:141](<../../../types/ai.ts#L141>) | TypeAliasDeclaration |
| [ModelProvider](<../symbols/files/types/ai.ts.md#s-2dd777b4b4e35e77>) | [types/ai.ts:145](<../../../types/ai.ts#L145>) | InterfaceDeclaration |
| [ContextIdentity](<../symbols/files/types/ai.ts.md#s-96fdf3e576876711>) | [types/ai.ts:149](<../../../types/ai.ts#L149>) | TypeAliasDeclaration |
| [ChatMessage](<../symbols/files/types/ai.ts.md#s-fe58a81fe02a42f7>) | [types/ai.ts:154](<../../../types/ai.ts#L154>) | TypeAliasDeclaration |
| [ChatAttempt](<../symbols/files/types/ai.ts.md#s-5bf2280aa4286b0a>) | [types/ai.ts:171](<../../../types/ai.ts#L171>) | TypeAliasDeclaration |
| [ContextBox](<../symbols/files/types/ai.ts.md#s-21c5b4479aafdca7>) | [types/ai.ts:178](<../../../types/ai.ts#L178>) | TypeAliasDeclaration |
| [ContextBoxItem](<../symbols/files/types/ai.ts.md#s-26098c2388aaf875>) | [types/ai.ts:187](<../../../types/ai.ts#L187>) | TypeAliasDeclaration |
| [ContextBoxEdit](<../symbols/files/types/ai.ts.md#s-f7dd86edcbc05627>) | [types/ai.ts:197](<../../../types/ai.ts#L197>) | TypeAliasDeclaration |
| [Conversation](<../symbols/files/types/ai.ts.md#s-746a849bce37023f>) | [types/ai.ts:205](<../../../types/ai.ts#L205>) | TypeAliasDeclaration |
| [AgentNodeKind](<../symbols/files/types/ai.ts.md#s-56a1a6ef4dbc1782>) | [types/ai.ts:221](<../../../types/ai.ts#L221>) | TypeAliasDeclaration |
| [ConstructionBoxBinding](<../symbols/files/types/ai.ts.md#s-5fc1d2bf7297c577>) | [types/ai.ts:229](<../../../types/ai.ts#L229>) | TypeAliasDeclaration |
| [ConstructionBoxPreview](<../symbols/files/types/ai.ts.md#s-f2dc4e9baf8127b8>) | [types/ai.ts:238](<../../../types/ai.ts#L238>) | TypeAliasDeclaration |
| [ConstructionFileBinding](<../symbols/files/types/ai.ts.md#s-546ce986a0187fca>) | [types/ai.ts:248](<../../../types/ai.ts#L248>) | TypeAliasDeclaration |
| [ConstructionSourceBinding](<../symbols/files/types/ai.ts.md#s-a1ecaa9c3ccd8ac8>) | [types/ai.ts:252](<../../../types/ai.ts#L252>) | TypeAliasDeclaration |
| [ConstructionFilePreview](<../symbols/files/types/ai.ts.md#s-be62133bc67cae27>) | [types/ai.ts:254](<../../../types/ai.ts#L254>) | TypeAliasDeclaration |
| [AgentConstructionConfig](<../symbols/files/types/ai.ts.md#s-cb1ce5758f42e3e3>) | [types/ai.ts:258](<../../../types/ai.ts#L258>) | TypeAliasDeclaration |
| [AgentConstructionInput](<../symbols/files/types/ai.ts.md#s-cf28c67a79d5fe7a>) | [types/ai.ts:281](<../../../types/ai.ts#L281>) | TypeAliasDeclaration |
| [AgentAppearanceOptions](<../symbols/files/types/ai.ts.md#s-66e130a948a5545d>) | [types/ai.ts:291](<../../../types/ai.ts#L291>) | TypeAliasDeclaration |
| [AgentAppearance](<../symbols/files/types/ai.ts.md#s-b6f3af483f3ab498>) | [types/ai.ts:296](<../../../types/ai.ts#L296>) | TypeAliasDeclaration |
| [AgentConfig](<../symbols/files/types/ai.ts.md#s-13992783960a658f>) | [types/ai.ts:302](<../../../types/ai.ts#L302>) | TypeAliasDeclaration |
| [RuntimeStatus](<../symbols/files/types/ai.ts.md#s-7fabf125e03924c2>) | [types/ai.ts:338](<../../../types/ai.ts#L338>) | TypeAliasDeclaration |
| [ModelPullStatus](<../symbols/files/types/ai.ts.md#s-6977fd97c6d0c8bc>) | [types/ai.ts:344](<../../../types/ai.ts#L344>) | TypeAliasDeclaration |
| [ChatState](<../symbols/files/types/ai.ts.md#s-e8b38f6eeb471edd>) | [types/ai.ts:349](<../../../types/ai.ts#L349>) | TypeAliasDeclaration |
| [ModelSettings](<../symbols/files/types/ai.ts.md#s-04a68bad8f0aaa6c>) | [types/ai.ts:372](<../../../types/ai.ts#L372>) | TypeAliasDeclaration |
| [ModelDescriptor](<../symbols/files/types/ai.ts.md#s-b33685998a6ef895>) | [types/ai.ts:385](<../../../types/ai.ts#L385>) | TypeAliasDeclaration |
| [ProviderStatus](<../symbols/files/types/ai.ts.md#s-5e90c376a9c6b490>) | [types/ai.ts:403](<../../../types/ai.ts#L403>) | TypeAliasDeclaration |
| [RegistryState](<../symbols/files/types/ai.ts.md#s-1adfd7adfec7a374>) | [types/ai.ts:412](<../../../types/ai.ts#L412>) | TypeAliasDeclaration |
| [ScopeSelection](<../symbols/files/types/ai.ts.md#s-0d126d3aab31d428>) | [types/ai.ts:419](<../../../types/ai.ts#L419>) | TypeAliasDeclaration |
| [ChatRequest](<../symbols/files/types/ai.ts.md#s-966dd5b5e17f2257>) | [types/ai.ts:423](<../../../types/ai.ts#L423>) | TypeAliasDeclaration |
| [ChatRun](<../symbols/files/types/ai.ts.md#s-9107cc315bc3890c>) | [types/ai.ts:430](<../../../types/ai.ts#L430>) | TypeAliasDeclaration |
| [ChatResult](<../symbols/files/types/ai.ts.md#s-f0c8ee1b47b7c6b4>) | [types/ai.ts:439](<../../../types/ai.ts#L439>) | TypeAliasDeclaration |
| [ChatEvent](<../symbols/files/types/ai.ts.md#s-bdf8f193f567dc5c>) | [types/ai.ts:440](<../../../types/ai.ts#L440>) | TypeAliasDeclaration |
| [ProviderUsageSnapshot](<../symbols/files/types/ai.ts.md#s-8ac981249c143ac1>) | [types/ai.ts:451](<../../../types/ai.ts#L451>) | InterfaceDeclaration |
| [OpenRouterUsageSnapshot](<../symbols/files/types/ai.ts.md#s-ead7e545cc03c00f>) | [types/ai.ts:477](<../../../types/ai.ts#L477>) | TypeAliasDeclaration |
| [AiBridge](<../symbols/files/types/ai.ts.md#s-93d72768051d3831>) | [types/ai.ts:481](<../../../types/ai.ts#L481>) | InterfaceDeclaration |
| [ProviderVerification](<../symbols/files/types/ai.ts.md#s-62eb6609ed4cab0d>) | [types/ai.ts:625](<../../../types/ai.ts#L625>) | TypeAliasDeclaration |
| [CredentialScope](<../symbols/files/types/ai.ts.md#s-942c662d6eacad41>) | [types/ai.ts:632](<../../../types/ai.ts#L632>) | TypeAliasDeclaration |
| [ProviderConnection](<../symbols/files/types/ai.ts.md#s-b210c7f25febf423>) | [types/ai.ts:634](<../../../types/ai.ts#L634>) | TypeAliasDeclaration |
| [ProvidedModelPreview](<../symbols/files/types/ai.ts.md#s-4a7543d70dcf34d6>) | [types/ai.ts:642](<../../../types/ai.ts#L642>) | TypeAliasDeclaration |
| [ModelCheckResult](<../symbols/files/types/ai.ts.md#s-40cefb82f20734da>) | [types/ai.ts:655](<../../../types/ai.ts#L655>) | TypeAliasDeclaration |
| [IdentitySource](<../symbols/files/types/backend-identity.ts.md#s-4d1c2a23af6fcb8a>) | [types/backend-identity.ts:1](<../../../types/backend-identity.ts#L1>) | TypeAliasDeclaration |
| [IdentityChunk](<../symbols/files/types/backend-identity.ts.md#s-57f48bdacc7dfb96>) | [types/backend-identity.ts:14](<../../../types/backend-identity.ts#L14>) | TypeAliasDeclaration |
| [IdentityCapability](<../symbols/files/types/backend-identity.ts.md#s-7409876be641d7e1>) | [types/backend-identity.ts:30](<../../../types/backend-identity.ts#L30>) | TypeAliasDeclaration |
| [IdentityLogEntry](<../symbols/files/types/backend-identity.ts.md#s-1fcc0c365da66d26>) | [types/backend-identity.ts:46](<../../../types/backend-identity.ts#L46>) | TypeAliasDeclaration |
| [IdentityConnection](<../symbols/files/types/backend-identity.ts.md#s-3f5cfa6204606a95>) | [types/backend-identity.ts:52](<../../../types/backend-identity.ts#L52>) | TypeAliasDeclaration |
| [IdentityManifest](<../symbols/files/types/backend-identity.ts.md#s-aa91ba36f0e5be90>) | [types/backend-identity.ts:64](<../../../types/backend-identity.ts#L64>) | TypeAliasDeclaration |
| [BackendIdentityState](<../symbols/files/types/backend-identity.ts.md#s-13d52ea672dc4e1d>) | [types/backend-identity.ts:121](<../../../types/backend-identity.ts#L121>) | TypeAliasDeclaration |
| [IdentityChunkPage](<../symbols/files/types/backend-identity.ts.md#s-2dc474f1aa68f8ae>) | [types/backend-identity.ts:133](<../../../types/backend-identity.ts#L133>) | TypeAliasDeclaration |
| [VaultEntry](<../symbols/files/types/electron.d.ts.md#s-e7fa56c6f824a06d>) | [types/electron.d.ts:5](<../../../types/electron.d.ts#L5>) | TypeAliasDeclaration |
| [VaultSnapshot](<../symbols/files/types/electron.d.ts.md#s-2f53be0c4bcd1857>) | [types/electron.d.ts:19](<../../../types/electron.d.ts#L19>) | TypeAliasDeclaration |
| [VaultIssue](<../symbols/files/types/electron.d.ts.md#s-345f7380a570d160>) | [types/electron.d.ts:30](<../../../types/electron.d.ts#L30>) | TypeAliasDeclaration |
| [VaultFile](<../symbols/files/types/electron.d.ts.md#s-5ec4c24d4fdcb7df>) | [types/electron.d.ts:35](<../../../types/electron.d.ts#L35>) | TypeAliasDeclaration |
| [VaultPdfFile](<../symbols/files/types/electron.d.ts.md#s-971f8fd54b765782>) | [types/electron.d.ts:43](<../../../types/electron.d.ts#L43>) | TypeAliasDeclaration |
| [VaultSearchResult](<../symbols/files/types/electron.d.ts.md#s-e0357336d377d487>) | [types/electron.d.ts:53](<../../../types/electron.d.ts#L53>) | TypeAliasDeclaration |
| [Station](<../symbols/files/types/electron.d.ts.md#s-732cb66f6918b14c>) | [types/electron.d.ts:60](<../../../types/electron.d.ts#L60>) | TypeAliasDeclaration |
| [StationAssignment](<../symbols/files/types/electron.d.ts.md#s-fe486bdcaeb845bb>) | [types/electron.d.ts:67](<../../../types/electron.d.ts#L67>) | TypeAliasDeclaration |
| [ActiveContextEntry](<../symbols/files/types/electron.d.ts.md#s-b71259046ea4cd34>) | [types/electron.d.ts:74](<../../../types/electron.d.ts#L74>) | TypeAliasDeclaration |
| [StationState](<../symbols/files/types/electron.d.ts.md#s-d490c146e919d217>) | [types/electron.d.ts:81](<../../../types/electron.d.ts#L81>) | TypeAliasDeclaration |
| [ContextPreview](<../symbols/files/types/electron.d.ts.md#s-92c886d761e0a6b9>) | [types/electron.d.ts:91](<../../../types/electron.d.ts#L91>) | TypeAliasDeclaration |
| [ContextSource](<../symbols/files/types/electron.d.ts.md#s-e97615db9bfe753c>) | [types/electron.d.ts:92](<../../../types/electron.d.ts#L92>) | TypeAliasDeclaration |
| [ContextPackage](<../symbols/files/types/electron.d.ts.md#s-741ec689b8aec57e>) | [types/electron.d.ts:104](<../../../types/electron.d.ts#L104>) | TypeAliasDeclaration |
| [ReattachmentSuggestion](<../symbols/files/types/electron.d.ts.md#s-004b997eb8d40017>) | [types/electron.d.ts:112](<../../../types/electron.d.ts#L112>) | TypeAliasDeclaration |
| [BrainScopeMode](<../symbols/files/types/electron.d.ts.md#s-fe7486b802703008>) | [types/electron.d.ts:116](<../../../types/electron.d.ts#L116>) | TypeAliasDeclaration |
| [BrainErrorCode](<../symbols/files/types/electron.d.ts.md#s-8d0e7e3cc443bfcd>) | [types/electron.d.ts:117](<../../../types/electron.d.ts#L117>) | TypeAliasDeclaration |
| [BrainScopeInput](<../symbols/files/types/electron.d.ts.md#s-b78bf12f1637afb8>) | [types/electron.d.ts:128](<../../../types/electron.d.ts#L128>) | TypeAliasDeclaration |
| [BrainSourceReadInput](<../symbols/files/types/electron.d.ts.md#s-c1d4b63bb7ca64fe>) | [types/electron.d.ts:133](<../../../types/electron.d.ts#L133>) | TypeAliasDeclaration |
| [BrainSource](<../symbols/files/types/electron.d.ts.md#s-f230963edadf1389>) | [types/electron.d.ts:138](<../../../types/electron.d.ts#L138>) | TypeAliasDeclaration |
| [BrainScope](<../symbols/files/types/electron.d.ts.md#s-9c0e1129861861e6>) | [types/electron.d.ts:149](<../../../types/electron.d.ts#L149>) | TypeAliasDeclaration |
| [BrainSourceContent](<../symbols/files/types/electron.d.ts.md#s-764b567db8c70d5e>) | [types/electron.d.ts:162](<../../../types/electron.d.ts#L162>) | TypeAliasDeclaration |
| [BrainScopeClientError](<../symbols/files/types/electron.d.ts.md#s-32af3b457bd8f62a>) | [types/electron.d.ts:173](<../../../types/electron.d.ts#L173>) | InterfaceDeclaration |
| [AgentAssignment](<../symbols/files/types/entity-agents.ts.md#s-5e48eda90091f3f9>) | [types/entity-agents.ts:4](<../../../types/entity-agents.ts#L4>) | TypeAliasDeclaration |
| [AssignmentContext](<../symbols/files/types/entity-agents.ts.md#s-9262f533b616a058>) | [types/entity-agents.ts:6](<../../../types/entity-agents.ts#L6>) | TypeAliasDeclaration |
| [AssignmentScope](<../symbols/files/types/entity-agents.ts.md#s-5b65a4dff08ee7a9>) | [types/entity-agents.ts:7](<../../../types/entity-agents.ts#L7>) | TypeAliasDeclaration |
| [AgentEvidenceReference](<../symbols/files/types/entity-agents.ts.md#s-b9511c40a21f99f2>) | [types/entity-agents.ts:9](<../../../types/entity-agents.ts#L9>) | TypeAliasDeclaration |
| [EntityAgentState](<../symbols/files/types/entity-agents.ts.md#s-1e4e937959e6738d>) | [types/entity-agents.ts:12](<../../../types/entity-agents.ts#L12>) | TypeAliasDeclaration |
| [EntityAgentBridge](<../symbols/files/types/entity-agents.ts.md#s-c94df23de05b6de6>) | [types/entity-agents.ts:34](<../../../types/entity-agents.ts#L34>) | InterfaceDeclaration |
| [EntityScopeContract](<../symbols/files/types/entity-scope.ts.md#s-bd758b5c07f77e29>) | [types/entity-scope.ts:2](<../../../types/entity-scope.ts#L2>) | TypeAliasDeclaration |
| [FinancialEvidence](<../symbols/files/types/entity-scope.ts.md#s-51cdbe0d98e2c06c>) | [types/entity-scope.ts:32](<../../../types/entity-scope.ts#L32>) | TypeAliasDeclaration |
| [BaselineCallPhase](<../symbols/files/types/front-office.ts.md#s-a064484de70b0f4e>) | [types/front-office.ts:2](<../../../types/front-office.ts#L2>) | TypeAliasDeclaration |
| [BaselineCall](<../symbols/files/types/front-office.ts.md#s-ca1ef3640e002139>) | [types/front-office.ts:5](<../../../types/front-office.ts#L5>) | TypeAliasDeclaration |
| [BaselineTrace](<../symbols/files/types/front-office.ts.md#s-443e5faa2a971bcd>) | [types/front-office.ts:31](<../../../types/front-office.ts#L31>) | TypeAliasDeclaration |
| [MetadataSource](<../symbols/files/types/front-office.ts.md#s-4792acdf12c0d2be>) | [types/front-office.ts:76](<../../../types/front-office.ts#L76>) | TypeAliasDeclaration |
| [ExperimentConfig](<../symbols/files/types/front-office.ts.md#s-264ca6a16295a13e>) | [types/front-office.ts:81](<../../../types/front-office.ts#L81>) | TypeAliasDeclaration |
| [ReliabilityEvidence](<../symbols/files/types/front-office.ts.md#s-a286a7d339b0eb1a>) | [types/front-office.ts:124](<../../../types/front-office.ts#L124>) | TypeAliasDeclaration |
| [ModelProfile](<../symbols/files/types/front-office.ts.md#s-fd4a75accf9b05fa>) | [types/front-office.ts:135](<../../../types/front-office.ts#L135>) | TypeAliasDeclaration |
| [ExperimentConversation](<../symbols/files/types/front-office.ts.md#s-6fcb3b0774017863>) | [types/front-office.ts:161](<../../../types/front-office.ts#L161>) | TypeAliasDeclaration |
| [FrontOfficeState](<../symbols/files/types/front-office.ts.md#s-8fb95c2bc55609e5>) | [types/front-office.ts:178](<../../../types/front-office.ts#L178>) | TypeAliasDeclaration |
| [ExperimentEvent](<../symbols/files/types/front-office.ts.md#s-d281d888d3bb2165>) | [types/front-office.ts:189](<../../../types/front-office.ts#L189>) | TypeAliasDeclaration |
| [ExperimentResult](<../symbols/files/types/front-office.ts.md#s-88c05cc12b7c2c0a>) | [types/front-office.ts:212](<../../../types/front-office.ts#L212>) | TypeAliasDeclaration |
| [ExperimentTask](<../symbols/files/types/front-office.ts.md#s-67972402de0554d9>) | [types/front-office.ts:224](<../../../types/front-office.ts#L224>) | TypeAliasDeclaration |
| [NormalizedChatRequest](<../symbols/files/types/front-office.ts.md#s-0caa72f2546f1d25>) | [types/front-office.ts:226](<../../../types/front-office.ts#L226>) | TypeAliasDeclaration |
| [TaskRequirements](<../symbols/files/types/front-office.ts.md#s-3dea6e0ffaab4765>) | [types/front-office.ts:233](<../../../types/front-office.ts#L233>) | TypeAliasDeclaration |
| [BudgetDecision](<../symbols/files/types/front-office.ts.md#s-8684fc34b622cdbe>) | [types/front-office.ts:247](<../../../types/front-office.ts#L247>) | TypeAliasDeclaration |
| [RoutingCandidate](<../symbols/files/types/front-office.ts.md#s-8df4cca70462c4e2>) | [types/front-office.ts:259](<../../../types/front-office.ts#L259>) | TypeAliasDeclaration |
| [RoutingPlan](<../symbols/files/types/front-office.ts.md#s-f4f6f0bcede67c8a>) | [types/front-office.ts:267](<../../../types/front-office.ts#L267>) | TypeAliasDeclaration |
| [LLMResponse](<../symbols/files/types/front-office.ts.md#s-1ff024739834355f>) | [types/front-office.ts:277](<../../../types/front-office.ts#L277>) | TypeAliasDeclaration |
| [LLMRequest](<../symbols/files/types/front-office.ts.md#s-e223afa5beb43db9>) | [types/front-office.ts:290](<../../../types/front-office.ts#L290>) | TypeAliasDeclaration |
| [LLMClient](<../symbols/files/types/front-office.ts.md#s-0ba703477555dcc0>) | [types/front-office.ts:309](<../../../types/front-office.ts#L309>) | InterfaceDeclaration |
| [RequestStageName](<../symbols/files/types/front-office.ts.md#s-5d6ebd640b850747>) | [types/front-office.ts:312](<../../../types/front-office.ts#L312>) | TypeAliasDeclaration |
| [RequestStage](<../symbols/files/types/front-office.ts.md#s-eb240d59cdd8378d>) | [types/front-office.ts:325](<../../../types/front-office.ts#L325>) | TypeAliasDeclaration |
| [WorldViewSource](<../symbols/files/types/worldview.ts.md#s-fd6c18f16844ae43>) | [types/worldview.ts:4](<../../../types/worldview.ts#L4>) | TypeAliasDeclaration |
| [WorldViewState](<../symbols/files/types/worldview.ts.md#s-9bf9066d688951cd>) | [types/worldview.ts:15](<../../../types/worldview.ts#L15>) | TypeAliasDeclaration |
| [UniverseEntry](<../symbols/files/types/worldview.ts.md#s-d9b233e4d5232411>) | [types/worldview.ts:22](<../../../types/worldview.ts#L22>) | TypeAliasDeclaration |
| [UniverseListing](<../symbols/files/types/worldview.ts.md#s-0a3b919df9182e13>) | [types/worldview.ts:29](<../../../types/worldview.ts#L29>) | TypeAliasDeclaration |
| [WorldViewOperation](<../symbols/files/types/worldview.ts.md#s-6854f2a83cb58d60>) | [types/worldview.ts:36](<../../../types/worldview.ts#L36>) | TypeAliasDeclaration |
| [WorldViewRequest](<../symbols/files/types/worldview.ts.md#s-da0f446f684bc7f2>) | [types/worldview.ts:59](<../../../types/worldview.ts#L59>) | TypeAliasDeclaration |
| [IndexedKnowledgeMenu](<../symbols/files/types/worldview.ts.md#s-ffc7ae0fc53610ee>) | [types/worldview.ts:80](<../../../types/worldview.ts#L80>) | TypeAliasDeclaration |
| [KnowledgeCarousel](<../symbols/files/types/worldview.ts.md#s-54fdcbada8704106>) | [types/worldview.ts:87](<../../../types/worldview.ts#L87>) | TypeAliasDeclaration |
| [CarouselObservation](<../symbols/files/types/worldview.ts.md#s-10d7a56ae020b570>) | [types/worldview.ts:95](<../../../types/worldview.ts#L95>) | TypeAliasDeclaration |
| [IndexValidation](<../symbols/files/types/worldview.ts.md#s-5a77bef040168123>) | [types/worldview.ts:102](<../../../types/worldview.ts#L102>) | TypeAliasDeclaration |
| [KnowledgeIndexState](<../symbols/files/types/worldview.ts.md#s-631e6a4e950c8fc5>) | [types/worldview.ts:106](<../../../types/worldview.ts#L106>) | TypeAliasDeclaration |
| [KnowledgeIndexSave](<../symbols/files/types/worldview.ts.md#s-9f04d09ee2613135>) | [types/worldview.ts:113](<../../../types/worldview.ts#L113>) | TypeAliasDeclaration |
| [KnowledgeSourcePreview](<../symbols/files/types/worldview.ts.md#s-80f74e55daee9ccf>) | [types/worldview.ts:121](<../../../types/worldview.ts#L121>) | TypeAliasDeclaration |
| [WorldViewBridge](<../symbols/files/types/worldview.ts.md#s-d2d30f2f23ee785f>) | [types/worldview.ts:128](<../../../types/worldview.ts#L128>) | TypeAliasDeclaration |

## Depends on

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

No cross-module production imports in this view.

## Depended on by

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

No cross-module production imports in this view.

## Contracts

- [ModelMessage](<../symbols/files/types/ai.ts.md#s-2b936fb712b9f445>) — typescript-declaration; exported.
- [ModelRequest](<../symbols/files/types/ai.ts.md#s-a2160509020fe1e7>) — typescript-declaration; exported.
- [ModelErrorCode](<../symbols/files/types/ai.ts.md#s-060ce9e7096a9810>) — typescript-declaration; exported.
- [ModelRuntimeErrorValue](<../symbols/files/types/ai.ts.md#s-1cca7bac55d14ec7>) — typescript-declaration; exported.
- [LocalModel](<../symbols/files/types/ai.ts.md#s-7b424e12b59f5c1e>) — typescript-declaration; exported.
- [ModelStatus](<../symbols/files/types/ai.ts.md#s-ee933aaab98b4858>) — typescript-declaration; exported.
- [ModelSourceReference](<../symbols/files/types/ai.ts.md#s-d2ad439e67e454d9>) — typescript-declaration; exported.
- [ModelAvailableSourceReference](<../symbols/files/types/ai.ts.md#s-9230ff0cab5639d1>) — typescript-declaration; exported.
- [ModelResponse](<../symbols/files/types/ai.ts.md#s-ce8979c4f1f6ebda>) — typescript-declaration; exported.
- [ContextModelResult](<../symbols/files/types/ai.ts.md#s-c72a217d40a1d913>) — typescript-declaration; exported.
- [ModelRunStatus](<../symbols/files/types/ai.ts.md#s-270381847e557d14>) — typescript-declaration; exported.
- [ModelRunErrorValue](<../symbols/files/types/ai.ts.md#s-9251901fd3e0b796>) — typescript-declaration; exported.
- [ModelRunRecord](<../symbols/files/types/ai.ts.md#s-7680439e71709d98>) — typescript-declaration; exported.
- [ModelConnectivityTest](<../symbols/files/types/ai.ts.md#s-f35aadf576d80236>) — typescript-declaration; exported.
- [ModelProvider](<../symbols/files/types/ai.ts.md#s-2dd777b4b4e35e77>) — typescript-declaration; exported.
- [ContextIdentity](<../symbols/files/types/ai.ts.md#s-96fdf3e576876711>) — typescript-declaration; exported.
- [ChatMessage](<../symbols/files/types/ai.ts.md#s-fe58a81fe02a42f7>) — typescript-declaration; exported.
- [ChatAttempt](<../symbols/files/types/ai.ts.md#s-5bf2280aa4286b0a>) — typescript-declaration; exported.
- [ContextBox](<../symbols/files/types/ai.ts.md#s-21c5b4479aafdca7>) — typescript-declaration; exported.
- [ContextBoxItem](<../symbols/files/types/ai.ts.md#s-26098c2388aaf875>) — typescript-declaration; exported.
- [ContextBoxEdit](<../symbols/files/types/ai.ts.md#s-f7dd86edcbc05627>) — typescript-declaration; exported.
- [Conversation](<../symbols/files/types/ai.ts.md#s-746a849bce37023f>) — typescript-declaration; exported.
- [AgentNodeKind](<../symbols/files/types/ai.ts.md#s-56a1a6ef4dbc1782>) — typescript-declaration; exported.
- [ConstructionBoxBinding](<../symbols/files/types/ai.ts.md#s-5fc1d2bf7297c577>) — typescript-declaration; exported.
- [ConstructionBoxPreview](<../symbols/files/types/ai.ts.md#s-f2dc4e9baf8127b8>) — typescript-declaration; exported.
- [ConstructionFileBinding](<../symbols/files/types/ai.ts.md#s-546ce986a0187fca>) — typescript-declaration; exported.
- [ConstructionSourceBinding](<../symbols/files/types/ai.ts.md#s-a1ecaa9c3ccd8ac8>) — typescript-declaration; exported.
- [ConstructionFilePreview](<../symbols/files/types/ai.ts.md#s-be62133bc67cae27>) — typescript-declaration; exported.
- [AgentConstructionConfig](<../symbols/files/types/ai.ts.md#s-cb1ce5758f42e3e3>) — typescript-declaration; exported.
- [AgentConstructionInput](<../symbols/files/types/ai.ts.md#s-cf28c67a79d5fe7a>) — typescript-declaration; exported.
- [AgentAppearanceOptions](<../symbols/files/types/ai.ts.md#s-66e130a948a5545d>) — typescript-declaration; exported.
- [AgentAppearance](<../symbols/files/types/ai.ts.md#s-b6f3af483f3ab498>) — typescript-declaration; exported.
- [AgentConfig](<../symbols/files/types/ai.ts.md#s-13992783960a658f>) — typescript-declaration; exported.
- [RuntimeStatus](<../symbols/files/types/ai.ts.md#s-7fabf125e03924c2>) — typescript-declaration; exported.
- [ModelPullStatus](<../symbols/files/types/ai.ts.md#s-6977fd97c6d0c8bc>) — typescript-declaration; exported.
- [ChatState](<../symbols/files/types/ai.ts.md#s-e8b38f6eeb471edd>) — typescript-declaration; exported.
- [ModelSettings](<../symbols/files/types/ai.ts.md#s-04a68bad8f0aaa6c>) — typescript-declaration; exported.
- [ModelDescriptor](<../symbols/files/types/ai.ts.md#s-b33685998a6ef895>) — typescript-declaration; exported.
- [ProviderStatus](<../symbols/files/types/ai.ts.md#s-5e90c376a9c6b490>) — typescript-declaration; exported.
- [RegistryState](<../symbols/files/types/ai.ts.md#s-1adfd7adfec7a374>) — typescript-declaration; exported.
- [ScopeSelection](<../symbols/files/types/ai.ts.md#s-0d126d3aab31d428>) — typescript-declaration; exported.
- [ChatRequest](<../symbols/files/types/ai.ts.md#s-966dd5b5e17f2257>) — typescript-declaration; exported.
- [ChatRun](<../symbols/files/types/ai.ts.md#s-9107cc315bc3890c>) — typescript-declaration; exported.
- [ChatResult](<../symbols/files/types/ai.ts.md#s-f0c8ee1b47b7c6b4>) — typescript-declaration; exported.
- [ChatEvent](<../symbols/files/types/ai.ts.md#s-bdf8f193f567dc5c>) — typescript-declaration; exported.
- [ProviderUsageSnapshot](<../symbols/files/types/ai.ts.md#s-8ac981249c143ac1>) — typescript-declaration; exported.
- [OpenRouterUsageSnapshot](<../symbols/files/types/ai.ts.md#s-ead7e545cc03c00f>) — typescript-declaration; exported.
- [AiBridge](<../symbols/files/types/ai.ts.md#s-93d72768051d3831>) — typescript-declaration; exported.
- [ProviderVerification](<../symbols/files/types/ai.ts.md#s-62eb6609ed4cab0d>) — typescript-declaration; exported.
- [CredentialScope](<../symbols/files/types/ai.ts.md#s-942c662d6eacad41>) — typescript-declaration; exported.
- [ProviderConnection](<../symbols/files/types/ai.ts.md#s-b210c7f25febf423>) — typescript-declaration; exported.
- [ProvidedModelPreview](<../symbols/files/types/ai.ts.md#s-4a7543d70dcf34d6>) — typescript-declaration; exported.
- [ModelCheckResult](<../symbols/files/types/ai.ts.md#s-40cefb82f20734da>) — typescript-declaration; exported.
- [IdentitySource](<../symbols/files/types/backend-identity.ts.md#s-4d1c2a23af6fcb8a>) — typescript-declaration; exported.
- [IdentityChunk](<../symbols/files/types/backend-identity.ts.md#s-57f48bdacc7dfb96>) — typescript-declaration; exported.
- [IdentityCapability](<../symbols/files/types/backend-identity.ts.md#s-7409876be641d7e1>) — typescript-declaration; exported.
- [IdentityLogEntry](<../symbols/files/types/backend-identity.ts.md#s-1fcc0c365da66d26>) — typescript-declaration; exported.
- [IdentityConnection](<../symbols/files/types/backend-identity.ts.md#s-3f5cfa6204606a95>) — typescript-declaration; exported.
- [IdentityManifest](<../symbols/files/types/backend-identity.ts.md#s-aa91ba36f0e5be90>) — typescript-declaration; exported.
- [BackendIdentityState](<../symbols/files/types/backend-identity.ts.md#s-13d52ea672dc4e1d>) — typescript-declaration; exported.
- [IdentityChunkPage](<../symbols/files/types/backend-identity.ts.md#s-2dc474f1aa68f8ae>) — typescript-declaration; exported.
- [VaultEntry](<../symbols/files/types/electron.d.ts.md#s-e7fa56c6f824a06d>) — typescript-declaration; exported.
- [VaultSnapshot](<../symbols/files/types/electron.d.ts.md#s-2f53be0c4bcd1857>) — typescript-declaration; exported.
- [VaultIssue](<../symbols/files/types/electron.d.ts.md#s-345f7380a570d160>) — typescript-declaration; exported.
- [VaultFile](<../symbols/files/types/electron.d.ts.md#s-5ec4c24d4fdcb7df>) — typescript-declaration; exported.
- [VaultPdfFile](<../symbols/files/types/electron.d.ts.md#s-971f8fd54b765782>) — typescript-declaration; exported.
- [VaultSearchResult](<../symbols/files/types/electron.d.ts.md#s-e0357336d377d487>) — typescript-declaration; exported.
- [Station](<../symbols/files/types/electron.d.ts.md#s-732cb66f6918b14c>) — typescript-declaration; exported.
- [StationAssignment](<../symbols/files/types/electron.d.ts.md#s-fe486bdcaeb845bb>) — typescript-declaration; exported.
- [ActiveContextEntry](<../symbols/files/types/electron.d.ts.md#s-b71259046ea4cd34>) — typescript-declaration; exported.
- [StationState](<../symbols/files/types/electron.d.ts.md#s-d490c146e919d217>) — typescript-declaration; exported.
- [ContextPreview](<../symbols/files/types/electron.d.ts.md#s-92c886d761e0a6b9>) — typescript-declaration; exported.
- [ContextSource](<../symbols/files/types/electron.d.ts.md#s-e97615db9bfe753c>) — typescript-declaration; exported.
- [ContextPackage](<../symbols/files/types/electron.d.ts.md#s-741ec689b8aec57e>) — typescript-declaration; exported.
- [ReattachmentSuggestion](<../symbols/files/types/electron.d.ts.md#s-004b997eb8d40017>) — typescript-declaration; exported.
- [BrainScopeMode](<../symbols/files/types/electron.d.ts.md#s-fe7486b802703008>) — typescript-declaration; exported.
- [BrainErrorCode](<../symbols/files/types/electron.d.ts.md#s-8d0e7e3cc443bfcd>) — typescript-declaration; exported.
- [BrainScopeInput](<../symbols/files/types/electron.d.ts.md#s-b78bf12f1637afb8>) — typescript-declaration; exported.
- [BrainSourceReadInput](<../symbols/files/types/electron.d.ts.md#s-c1d4b63bb7ca64fe>) — typescript-declaration; exported.
- [BrainSource](<../symbols/files/types/electron.d.ts.md#s-f230963edadf1389>) — typescript-declaration; exported.
- [BrainScope](<../symbols/files/types/electron.d.ts.md#s-9c0e1129861861e6>) — typescript-declaration; exported.
- [BrainSourceContent](<../symbols/files/types/electron.d.ts.md#s-764b567db8c70d5e>) — typescript-declaration; exported.
- [BrainScopeClientError](<../symbols/files/types/electron.d.ts.md#s-32af3b457bd8f62a>) — typescript-declaration; exported.
- [Window](<../symbols/files/types/electron.d.ts.md#s-a6dfa74f6536d789>) — typescript-declaration; local schema/type.
- [AgentAssignment](<../symbols/files/types/entity-agents.ts.md#s-5e48eda90091f3f9>) — typescript-declaration; exported.
- [AssignmentContext](<../symbols/files/types/entity-agents.ts.md#s-9262f533b616a058>) — typescript-declaration; exported.
- [AssignmentScope](<../symbols/files/types/entity-agents.ts.md#s-5b65a4dff08ee7a9>) — typescript-declaration; exported.
- [AgentEvidenceReference](<../symbols/files/types/entity-agents.ts.md#s-b9511c40a21f99f2>) — typescript-declaration; exported.
- [EntityAgentState](<../symbols/files/types/entity-agents.ts.md#s-1e4e937959e6738d>) — typescript-declaration; exported.
- [EntityAgentBridge](<../symbols/files/types/entity-agents.ts.md#s-c94df23de05b6de6>) — typescript-declaration; exported.
- [EntityScopeContract](<../symbols/files/types/entity-scope.ts.md#s-bd758b5c07f77e29>) — typescript-declaration; exported.
- [FinancialEvidence](<../symbols/files/types/entity-scope.ts.md#s-51cdbe0d98e2c06c>) — typescript-declaration; exported.
- [BaselineCallPhase](<../symbols/files/types/front-office.ts.md#s-a064484de70b0f4e>) — typescript-declaration; exported.
- [BaselineCall](<../symbols/files/types/front-office.ts.md#s-ca1ef3640e002139>) — typescript-declaration; exported.
- [BaselineTrace](<../symbols/files/types/front-office.ts.md#s-443e5faa2a971bcd>) — typescript-declaration; exported.
- [MetadataSource](<../symbols/files/types/front-office.ts.md#s-4792acdf12c0d2be>) — typescript-declaration; exported.
- [ExperimentConfig](<../symbols/files/types/front-office.ts.md#s-264ca6a16295a13e>) — typescript-declaration; exported.
- [ReliabilityEvidence](<../symbols/files/types/front-office.ts.md#s-a286a7d339b0eb1a>) — typescript-declaration; exported.
- [ModelProfile](<../symbols/files/types/front-office.ts.md#s-fd4a75accf9b05fa>) — typescript-declaration; exported.
- [ExperimentConversation](<../symbols/files/types/front-office.ts.md#s-6fcb3b0774017863>) — typescript-declaration; exported.
- [FrontOfficeState](<../symbols/files/types/front-office.ts.md#s-8fb95c2bc55609e5>) — typescript-declaration; exported.
- [ExperimentEvent](<../symbols/files/types/front-office.ts.md#s-d281d888d3bb2165>) — typescript-declaration; exported.
- [ExperimentResult](<../symbols/files/types/front-office.ts.md#s-88c05cc12b7c2c0a>) — typescript-declaration; exported.
- [ExperimentTask](<../symbols/files/types/front-office.ts.md#s-67972402de0554d9>) — typescript-declaration; exported.
- [NormalizedChatRequest](<../symbols/files/types/front-office.ts.md#s-0caa72f2546f1d25>) — typescript-declaration; exported.
- [TaskRequirements](<../symbols/files/types/front-office.ts.md#s-3dea6e0ffaab4765>) — typescript-declaration; exported.
- [BudgetDecision](<../symbols/files/types/front-office.ts.md#s-8684fc34b622cdbe>) — typescript-declaration; exported.
- [RoutingCandidate](<../symbols/files/types/front-office.ts.md#s-8df4cca70462c4e2>) — typescript-declaration; exported.
- [RoutingPlan](<../symbols/files/types/front-office.ts.md#s-f4f6f0bcede67c8a>) — typescript-declaration; exported.
- [LLMResponse](<../symbols/files/types/front-office.ts.md#s-1ff024739834355f>) — typescript-declaration; exported.
- [LLMRequest](<../symbols/files/types/front-office.ts.md#s-e223afa5beb43db9>) — typescript-declaration; exported.
- [LLMClient](<../symbols/files/types/front-office.ts.md#s-0ba703477555dcc0>) — typescript-declaration; exported.
- [RequestStageName](<../symbols/files/types/front-office.ts.md#s-5d6ebd640b850747>) — typescript-declaration; exported.
- [RequestStage](<../symbols/files/types/front-office.ts.md#s-eb240d59cdd8378d>) — typescript-declaration; exported.
- [WorldViewSource](<../symbols/files/types/worldview.ts.md#s-fd6c18f16844ae43>) — typescript-declaration; exported.
- [WorldViewState](<../symbols/files/types/worldview.ts.md#s-9bf9066d688951cd>) — typescript-declaration; exported.
- [UniverseEntry](<../symbols/files/types/worldview.ts.md#s-d9b233e4d5232411>) — typescript-declaration; exported.
- [UniverseListing](<../symbols/files/types/worldview.ts.md#s-0a3b919df9182e13>) — typescript-declaration; exported.
- [WorldViewOperation](<../symbols/files/types/worldview.ts.md#s-6854f2a83cb58d60>) — typescript-declaration; exported.
- [WorldViewRequest](<../symbols/files/types/worldview.ts.md#s-da0f446f684bc7f2>) — typescript-declaration; exported.
- [IndexedKnowledgeMenu](<../symbols/files/types/worldview.ts.md#s-ffc7ae0fc53610ee>) — typescript-declaration; exported.
- [KnowledgeCarousel](<../symbols/files/types/worldview.ts.md#s-54fdcbada8704106>) — typescript-declaration; exported.
- [CarouselObservation](<../symbols/files/types/worldview.ts.md#s-10d7a56ae020b570>) — typescript-declaration; exported.
- [IndexValidation](<../symbols/files/types/worldview.ts.md#s-5a77bef040168123>) — typescript-declaration; exported.
- [KnowledgeIndexState](<../symbols/files/types/worldview.ts.md#s-631e6a4e950c8fc5>) — typescript-declaration; exported.
- [KnowledgeIndexSave](<../symbols/files/types/worldview.ts.md#s-9f04d09ee2613135>) — typescript-declaration; exported.
- [PreviewMetadata](<../symbols/files/types/worldview.ts.md#s-58e72e71d4fcda60>) — typescript-declaration; local schema/type.
- [KnowledgeSourcePreview](<../symbols/files/types/worldview.ts.md#s-80f74e55daee9ccf>) — typescript-declaration; exported.
- [WorldViewBridge](<../symbols/files/types/worldview.ts.md#s-d2d30f2f23ee785f>) — typescript-declaration; exported.

## Source inventory

| File | Role | Declarations |
| --- | --- | --- |
| [types/ai.ts:1](<../../../types/ai.ts#L1>) | declaration | 133 |
| [types/backend-identity.ts:1](<../../../types/backend-identity.ts#L1>) | declaration | 8 |
| [types/electron.d.ts:1](<../../../types/electron.d.ts#L1>) | declaration | 37 |
| [types/entity-agents.ts:1](<../../../types/entity-agents.ts#L1>) | declaration | 13 |
| [types/entity-scope.ts:1](<../../../types/entity-scope.ts#L1>) | declaration | 2 |
| [types/front-office.ts:1](<../../../types/front-office.ts#L1>) | declaration | 26 |
| [types/pdfjs-dist.d.ts:1](<../../../types/pdfjs-dist.d.ts#L1>) | declaration | 0 |
| [types/worldview.ts:1](<../../../types/worldview.ts#L1>) | declaration | 16 |
