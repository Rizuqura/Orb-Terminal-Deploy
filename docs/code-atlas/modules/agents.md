# Assigned Agents and jurisdiction

[Atlas](<../README.md>) / [All symbols and callers/callees](<../symbols/agents.md>)

Owns Entity assignment, construction, scoped consultation, proposals and authorized execution integration.

Owns: Assignment/jurisdiction/construction modules under electron/ai/. This ownership is editorial; source locations and import edges below are generated facts.

13 source files; 261 callable declarations; 33 contract declarations.

## Entry points and exported symbols

Candidates from compiler export tables and methods on exported classes. Registration, availability, authorization and runtime reachability must be checked separately.

| Symbol | Source | Kind |
| --- | --- | --- |
| [contextBoxBindingSchema](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-da148b27eb7b9482>) | [electron/ai/agents/agent-construction.cjs:15](<../../../electron/ai/agents/agent-construction.cjs#L15>) | SchemaBinding |
| [contextFileBindingSchema](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-32fff8475b7ec0bc>) | [electron/ai/agents/agent-construction.cjs:43](<../../../electron/ai/agents/agent-construction.cjs#L43>) | SchemaBinding |
| [constructionSourceSchema](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-28b0710be69665f1>) | [electron/ai/agents/agent-construction.cjs:54](<../../../electron/ai/agents/agent-construction.cjs#L54>) | SchemaBinding |
| [appearanceOptions](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-ddaff5b7a3fca815>) | [electron/ai/agents/agent-construction.cjs:65](<../../../electron/ai/agents/agent-construction.cjs#L65>) | SchemaBinding |
| [appearanceSchema](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-81ff0935ce01c6ff>) | [electron/ai/agents/agent-construction.cjs:77](<../../../electron/ai/agents/agent-construction.cjs#L77>) | VariableDeclaration |
| [defaultAppearance](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-641c1e477c06d375>) | [electron/ai/agents/agent-construction.cjs:80](<../../../electron/ai/agents/agent-construction.cjs#L80>) | ArrowFunction |
| [configSchema](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-15a15f2d952c2199>) | [electron/ai/agents/agent-construction.cjs:111](<../../../electron/ai/agents/agent-construction.cjs#L111>) | SchemaBinding |
| [avatarSchema](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-565fdccd23aa3c44>) | [electron/ai/agents/agent-construction.cjs:128](<../../../electron/ai/agents/agent-construction.cjs#L128>) | SchemaBinding |
| [stateSchema](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-84b55bf98989070e>) | [electron/ai/agents/agent-construction.cjs:142](<../../../electron/ai/agents/agent-construction.cjs#L142>) | SchemaBinding |
| [defaults](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-41defd8ba1b21f76>) | [electron/ai/agents/agent-construction.cjs:164](<../../../electron/ai/agents/agent-construction.cjs#L164>) | FunctionDeclaration |
| [validateConstruction](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-a6b2ba9ba7118c48>) | [electron/ai/agents/agent-construction.cjs:208](<../../../electron/ai/agents/agent-construction.cjs#L208>) | FunctionDeclaration |
| [AGENT_ID](<../symbols/files/electron/ai/agents/agent-policy.cjs.md#s-6f77f2e1b77fb184>) | [electron/ai/agents/agent-policy.cjs:2](<../../../electron/ai/agents/agent-policy.cjs#L2>) | VariableDeclaration |
| [AGENT_DEFINITIONS](<../symbols/files/electron/ai/agents/agent-policy.cjs.md#s-4bd712b678eef179>) | [electron/ai/agents/agent-policy.cjs:3](<../../../electron/ai/agents/agent-policy.cjs#L3>) | VariableDeclaration |
| [validateCustomInstructions](<../symbols/files/electron/ai/agents/agent-policy.cjs.md#s-0dbc6d2e83719bfc>) | [electron/ai/agents/agent-policy.cjs:9](<../../../electron/ai/agents/agent-policy.cjs#L9>) | FunctionDeclaration |
| [AgentStore](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-5c48479ffb9d36b6>) | [electron/ai/agents/agent-store.cjs:117](<../../../electron/ai/agents/agent-store.cjs#L117>) | ClassDeclaration |
| [inactiveIntegration](<../symbols/files/electron/ai/agents/assigned-chat.cjs.md#s-b33402ed08f2094c>) | [electron/ai/agents/assigned-chat.cjs:9](<../../../electron/ai/agents/assigned-chat.cjs#L9>) | FunctionDeclaration |
| [runAssignedTurn](<../symbols/files/electron/ai/agents/assigned-chat.cjs.md#s-d49a3f162aa849c6>) | [electron/ai/agents/assigned-chat.cjs:17](<../../../electron/ai/agents/assigned-chat.cjs#L17>) | FunctionDeclaration |
| [MAX_GUIDANCE_CHARS](<../symbols/files/electron/ai/agents/construction-context.cjs.md#s-349ee1b1be589a78>) | [electron/ai/agents/construction-context.cjs:13](<../../../electron/ai/agents/construction-context.cjs#L13>) | VariableDeclaration |
| [readFile](<../symbols/files/electron/ai/agents/construction-context.cjs.md#s-92e0b43be6c8bdfa>) | [electron/ai/agents/construction-context.cjs:94](<../../../electron/ai/agents/construction-context.cjs#L94>) | FunctionDeclaration |
| [readBinding](<../symbols/files/electron/ai/agents/construction-context.cjs.md#s-54e70a99495cef66>) | [electron/ai/agents/construction-context.cjs:143](<../../../electron/ai/agents/construction-context.cjs#L143>) | ArrowFunction |
| [readBox](<../symbols/files/electron/ai/agents/construction-context.cjs.md#s-0167880abd81151d>) | [electron/ai/agents/construction-context.cjs:149](<../../../electron/ai/agents/construction-context.cjs#L149>) | FunctionDeclaration |
| [constructionReferences](<../symbols/files/electron/ai/agents/construction-context.cjs.md#s-3b253d74a6be9ac5>) | [electron/ai/agents/construction-context.cjs:160](<../../../electron/ai/agents/construction-context.cjs#L160>) | FunctionDeclaration |
| [responseFormat](<../symbols/files/electron/ai/agents/entity-agent-protocol.cjs.md#s-0c60f9e9feda298f>) | [electron/ai/agents/entity-agent-protocol.cjs:23](<../../../electron/ai/agents/entity-agent-protocol.cjs#L23>) | SchemaBinding |
| [instruction](<../symbols/files/electron/ai/agents/entity-agent-protocol.cjs.md#s-e28c4b7ad5062610>) | [electron/ai/agents/entity-agent-protocol.cjs:53](<../../../electron/ai/agents/entity-agent-protocol.cjs#L53>) | VariableDeclaration |
| [isEntityProtocolFormat](<../symbols/files/electron/ai/agents/entity-agent-protocol.cjs.md#s-2fa7fd8eafff2d5a>) | [electron/ai/agents/entity-agent-protocol.cjs:64](<../../../electron/ai/agents/entity-agent-protocol.cjs#L64>) | FunctionDeclaration |
| [parseAction](<../symbols/files/electron/ai/agents/entity-agent-protocol.cjs.md#s-5d522778695a1a73>) | [electron/ai/agents/entity-agent-protocol.cjs:72](<../../../electron/ai/agents/entity-agent-protocol.cjs#L72>) | FunctionDeclaration |
| [runEntityProtocol](<../symbols/files/electron/ai/agents/entity-agent-protocol.cjs.md#s-2571354a353c1651>) | [electron/ai/agents/entity-agent-protocol.cjs:123](<../../../electron/ai/agents/entity-agent-protocol.cjs#L123>) | FunctionDeclaration |
| [connectedNodes](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-2a1e926ba326d5b1>) | [electron/ai/agents/entity-agents.cjs:119](<../../../electron/ai/agents/entity-agents.cjs#L119>) | FunctionDeclaration |
| [EntityAgentService](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-193c5afbecb60f76>) | [electron/ai/agents/entity-agents.cjs:159](<../../../electron/ai/agents/entity-agents.cjs#L159>) | ClassDeclaration |
| [denied](<../symbols/files/electron/ai/agents/entity-jurisdiction.cjs.md#s-ec75dbd8b94ac8b1>) | [electron/ai/agents/entity-jurisdiction.cjs:8](<../../../electron/ai/agents/entity-jurisdiction.cjs#L8>) | FunctionDeclaration |
| [jurisdiction](<../symbols/files/electron/ai/agents/entity-jurisdiction.cjs.md#s-55f9b7e048d43ef2>) | [electron/ai/agents/entity-jurisdiction.cjs:16](<../../../electron/ai/agents/entity-jurisdiction.cjs#L16>) | FunctionDeclaration |
| [issueDispatch](<../symbols/files/electron/ai/agents/entity-jurisdiction.cjs.md#s-67744a7d7606db18>) | [electron/ai/agents/entity-jurisdiction.cjs:34](<../../../electron/ai/agents/entity-jurisdiction.cjs#L34>) | FunctionDeclaration |
| [assertDispatch](<../symbols/files/electron/ai/agents/entity-jurisdiction.cjs.md#s-72cd2ae223f6b752>) | [electron/ai/agents/entity-jurisdiction.cjs:91](<../../../electron/ai/agents/entity-jurisdiction.cjs#L91>) | FunctionDeclaration |
| [revokeDispatch](<../symbols/files/electron/ai/agents/entity-jurisdiction.cjs.md#s-2b9cc71d24144fdc>) | [electron/ai/agents/entity-jurisdiction.cjs:97](<../../../electron/ai/agents/entity-jurisdiction.cjs#L97>) | FunctionDeclaration |
| [connectorMetadata](<../symbols/files/electron/ai/agents/entity-jurisdiction.cjs.md#s-fb7275c229a32a69>) | [electron/ai/agents/entity-jurisdiction.cjs:102](<../../../electron/ai/agents/entity-jurisdiction.cjs#L102>) | FunctionDeclaration |
| [GATEWAY_ID](<../symbols/files/electron/ai/agents/gateway-profile.cjs.md#s-ec341f7833b3575a>) | [electron/ai/agents/gateway-profile.cjs:1](<../../../electron/ai/agents/gateway-profile.cjs#L1>) | VariableDeclaration |
| [gatewayProfile](<../symbols/files/electron/ai/agents/gateway-profile.cjs.md#s-a31ba5d37b2db799>) | [electron/ai/agents/gateway-profile.cjs:3](<../../../electron/ai/agents/gateway-profile.cjs#L3>) | FunctionDeclaration |
| [AgentStore.normalizeProfiles](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-3b587231b3c639de>) | [electron/ai/agents/agent-store.cjs:125](<../../../electron/ai/agents/agent-store.cjs#L125>) | MethodDeclaration |
| [AgentStore.read](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-3be90932d4fcc267>) | [electron/ai/agents/agent-store.cjs:148](<../../../electron/ai/agents/agent-store.cjs#L148>) | MethodDeclaration |
| [AgentStore.list](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-34fc9e69d7172ee9>) | [electron/ai/agents/agent-store.cjs:165](<../../../electron/ai/agents/agent-store.cjs#L165>) | MethodDeclaration |
| [AgentStore.archive](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-92d1829d7ff7e323>) | [electron/ai/agents/agent-store.cjs:179](<../../../electron/ai/agents/agent-store.cjs#L179>) | MethodDeclaration |
| [AgentStore.create](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-a855b2d37033dc99>) | [electron/ai/agents/agent-store.cjs:193](<../../../electron/ai/agents/agent-store.cjs#L193>) | MethodDeclaration |
| [AgentStore.get](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-feff3820609fc57c>) | [electron/ai/agents/agent-store.cjs:245](<../../../electron/ai/agents/agent-store.cjs#L245>) | MethodDeclaration |
| [AgentStore.avatarUrl](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-78d662b9ac7d6d48>) | [electron/ai/agents/agent-store.cjs:320](<../../../electron/ai/agents/agent-store.cjs#L320>) | MethodDeclaration |
| [AgentStore.resolveAppearance](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-131f9ea2850450d6>) | [electron/ai/agents/agent-store.cjs:336](<../../../electron/ai/agents/agent-store.cjs#L336>) | MethodDeclaration |
| [AgentStore.backdropAsset](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-3f40538fbdbbeacd>) | [electron/ai/agents/agent-store.cjs:347](<../../../electron/ai/agents/agent-store.cjs#L347>) | MethodDeclaration |
| [AgentStore.constructionAvatar](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-7aaef4f6575aff33>) | [electron/ai/agents/agent-store.cjs:368](<../../../electron/ai/agents/agent-store.cjs#L368>) | MethodDeclaration |
| [AgentStore.saveConstruction](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-79e9bb1291ef0de1>) | [electron/ai/agents/agent-store.cjs:388](<../../../electron/ai/agents/agent-store.cjs#L388>) | MethodDeclaration |
| [AgentStore.decodePicture](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-2b527d12d06d9f39>) | [electron/ai/agents/agent-store.cjs:486](<../../../electron/ai/agents/agent-store.cjs#L486>) | MethodDeclaration |
| [AgentStore.prepareBackdrop](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-1bfecd82d2554bef>) | [electron/ai/agents/agent-store.cjs:524](<../../../electron/ai/agents/agent-store.cjs#L524>) | MethodDeclaration |
| [AgentStore.prepareAvatar](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-04663720655bccdc>) | [electron/ai/agents/agent-store.cjs:559](<../../../electron/ai/agents/agent-store.cjs#L559>) | MethodDeclaration |
| [AgentStore.save](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-0dc45f8eafe8dd4b>) | [electron/ai/agents/agent-store.cjs:579](<../../../electron/ai/agents/agent-store.cjs#L579>) | MethodDeclaration |
| [EntityAgentService.root](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-df9a891aa093bf3b>) | [electron/ai/agents/entity-agents.cjs:179](<../../../electron/ai/agents/entity-agents.cjs#L179>) | MethodDeclaration |
| [EntityAgentService.directory](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-44a52aced6aae927>) | [electron/ai/agents/entity-agents.cjs:187](<../../../electron/ai/agents/entity-agents.cjs#L187>) | MethodDeclaration |
| [EntityAgentService.checkPath](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-939661335d9f3348>) | [electron/ai/agents/entity-agents.cjs:192](<../../../electron/ai/agents/entity-agents.cjs#L192>) | MethodDeclaration |
| [EntityAgentService.read](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-a00950b594b6d966>) | [electron/ai/agents/entity-agents.cjs:202](<../../../electron/ai/agents/entity-agents.cjs#L202>) | MethodDeclaration |
| [EntityAgentService.write](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-e7a4ae6764a11ce8>) | [electron/ai/agents/entity-agents.cjs:211](<../../../electron/ai/agents/entity-agents.cjs#L211>) | MethodDeclaration |
| [EntityAgentService.binding](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-7175d0f827c9b380>) | [electron/ai/agents/entity-agents.cjs:219](<../../../electron/ai/agents/entity-agents.cjs#L219>) | MethodDeclaration |
| [EntityAgentService.list](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-ab09f223beb9b320>) | [electron/ai/agents/entity-agents.cjs:233](<../../../electron/ai/agents/entity-agents.cjs#L233>) | MethodDeclaration |
| [EntityAgentService.assign](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-73bdd960fa718482>) | [electron/ai/agents/entity-agents.cjs:252](<../../../electron/ai/agents/entity-agents.cjs#L252>) | MethodDeclaration |
| [EntityAgentService.remove](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-bfc41a1346a43c43>) | [electron/ai/agents/entity-agents.cjs:287](<../../../electron/ai/agents/entity-agents.cjs#L287>) | MethodDeclaration |
| [EntityAgentService.clearChat](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-97d681716e8cf22b>) | [electron/ai/agents/entity-agents.cjs:301](<../../../electron/ai/agents/entity-agents.cjs#L301>) | MethodDeclaration |
| [EntityAgentService.session](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-4346c0cd218a9337>) | [electron/ai/agents/entity-agents.cjs:315](<../../../electron/ai/agents/entity-agents.cjs#L315>) | MethodDeclaration |
| [EntityAgentService.saveSession](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-3d4736edf1213a5d>) | [electron/ai/agents/entity-agents.cjs:340](<../../../electron/ai/agents/entity-agents.cjs#L340>) | MethodDeclaration |
| [EntityAgentService.runtime](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-63e0f26e50c322d8>) | [electron/ai/agents/entity-agents.cjs:365](<../../../electron/ai/agents/entity-agents.cjs#L365>) | MethodDeclaration |
| [EntityAgentService.refreshIdentity](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-9098e6f9d5507c2b>) | [electron/ai/agents/entity-agents.cjs:395](<../../../electron/ai/agents/entity-agents.cjs#L395>) | MethodDeclaration |
| [EntityAgentService.context](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-75e530c33cfe5d57>) | [electron/ai/agents/entity-agents.cjs:413](<../../../electron/ai/agents/entity-agents.cjs#L413>) | MethodDeclaration |
| [EntityAgentService.open](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-c46524c3693da57f>) | [electron/ai/agents/entity-agents.cjs:440](<../../../electron/ai/agents/entity-agents.cjs#L440>) | MethodDeclaration |
| [EntityAgentService.settings](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-4c17de1bd1ffb818>) | [electron/ai/agents/entity-agents.cjs:459](<../../../electron/ai/agents/entity-agents.cjs#L459>) | MethodDeclaration |
| [EntityAgentService.retrieve](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-a16c0b83c2e13037>) | [electron/ai/agents/entity-agents.cjs:468](<../../../electron/ai/agents/entity-agents.cjs#L468>) | MethodDeclaration |
| [EntityAgentService.toolRuntime](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-516aa2bae4682280>) | [electron/ai/agents/entity-agents.cjs:491](<../../../electron/ai/agents/entity-agents.cjs#L491>) | MethodDeclaration |
| [EntityAgentService.send](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-0fdbcffdd7f01488>) | [electron/ai/agents/entity-agents.cjs:558](<../../../electron/ai/agents/entity-agents.cjs#L558>) | MethodDeclaration |
| [EntityAgentService.sendTurn](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-c68b9bb18b5ff4bf>) | [electron/ai/agents/entity-agents.cjs:620](<../../../electron/ai/agents/entity-agents.cjs#L620>) | MethodDeclaration |

## Depends on

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Retained AI runtime](<ai-runtime.md>): 28 import sites; example [electron/ai/agents/agent-construction.cjs:1](<../../../electron/ai/agents/agent-construction.cjs#L1>).
- [Connectors](<connectors.md>): 1 import sites; example [electron/ai/agents/entity-jurisdiction.cjs:3](<../../../electron/ai/agents/entity-jurisdiction.cjs#L3>).
- [Entity domain](<entity-domain.md>): 1 import sites; example [electron/ai/agents/entity-agents.cjs:37](<../../../electron/ai/agents/entity-agents.cjs#L37>).
- [Backend Identity](<identity.md>): 1 import sites; example [electron/ai/agents/entity-agents.cjs:40](<../../../electron/ai/agents/entity-agents.cjs#L40>).

## Depended on by

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Retained AI runtime](<ai-runtime.md>): 8 import sites; example [electron/ai/chat/chat-service.cjs:6](<../../../electron/ai/chat/chat-service.cjs#L6>).
- [Electron composition and IPC security](<desktop.md>): 1 import sites; example [electron/main.cjs:36](<../../../electron/main.cjs#L36>).
- [Model-provider adapters](<providers.md>): 2 import sites; example [electron/ai/providers/gemini-provider.cjs:285](<../../../electron/ai/providers/gemini-provider.cjs#L285>).

## Contracts

- [identifier](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-2a35b33a0b468a16>) — zod-syntax-candidate; local schema/type.
- [contextBoxBindingSchema](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-da148b27eb7b9482>) — zod-syntax-candidate; exported.
- [contextFileBindingSchema](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-32fff8475b7ec0bc>) — zod-syntax-candidate; exported.
- [constructionSourceSchema](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-28b0710be69665f1>) — zod-syntax-candidate; exported.
- [imageReference](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-3aef67c63ab74bef>) — zod-syntax-candidate; local schema/type.
- [appearanceOptions](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-ddaff5b7a3fca815>) — zod-syntax-candidate; exported.
- [nodeSchema](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-7979cbe99ac59a6a>) — zod-syntax-candidate; local schema/type.
- [configSchema](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-15a15f2d952c2199>) — zod-syntax-candidate; exported.
- [avatarSchema](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-565fdccd23aa3c44>) — zod-syntax-candidate; exported.
- [stateSchema](<../symbols/files/electron/ai/agents/agent-construction.cjs.md#s-84b55bf98989070e>) — zod-syntax-candidate; exported.
- [idSchema](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-97ff5589158b9f2a>) — zod-syntax-candidate; local schema/type.
- [rowSchema](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-9414db7ddfffa59c>) — zod-syntax-candidate; local schema/type.
- [schema](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-dfcd237495d42ab5>) — zod-syntax-candidate; local schema/type.
- [AgentStore.archive.&lt;anonymous@180:23&gt;.{ id }](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-1224270a7b5fb39d>) — zod-syntax-candidate; local schema/type.
- [AgentStore.create.&lt;anonymous@194:23&gt;.patch](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-462acc67e49dc642>) — zod-syntax-candidate; local schema/type.
- [AgentStore.saveConstruction.&lt;anonymous@389:23&gt;.patch](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-236a247583a053e3>) — zod-syntax-candidate; local schema/type.
- [AgentStore.save.&lt;anonymous@580:23&gt;.patch](<../symbols/files/electron/ai/agents/agent-store.cjs.md#s-4faff5b06043bb90>) — zod-syntax-candidate; local schema/type.
- [identifier](<../symbols/files/electron/ai/agents/entity-agent-protocol.cjs.md#s-80b93c975cefbbb6>) — zod-syntax-candidate; local schema/type.
- [hash](<../symbols/files/electron/ai/agents/entity-agent-protocol.cjs.md#s-438b30ce597f8c49>) — zod-syntax-candidate; local schema/type.
- [fields](<../symbols/files/electron/ai/agents/entity-agent-protocol.cjs.md#s-4c4bcebe95a05d7a>) — zod-syntax-candidate; local schema/type.
- [proposalSchema](<../symbols/files/electron/ai/agents/entity-agent-protocol.cjs.md#s-62d334060e3787e8>) — zod-syntax-candidate; local schema/type.
- [responseFormat](<../symbols/files/electron/ai/agents/entity-agent-protocol.cjs.md#s-0c60f9e9feda298f>) — zod-syntax-candidate; exported.
- [contracts](<../symbols/files/electron/ai/agents/entity-agent-protocol.cjs.md#s-804e5484fb9de8e4>) — zod-syntax-candidate; local schema/type.
- [id](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-f5e705df997bc53b>) — zod-syntax-candidate; local schema/type.
- [assignmentSchema](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-0c2a6d43a8365790>) — zod-syntax-candidate; local schema/type.
- [stateSchema](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-b394375d1b7b8392>) — zod-syntax-candidate; local schema/type.
- [referenceSchema](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-6949933a6e15fa98>) — zod-syntax-candidate; local schema/type.
- [sessionSchema](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-dfac471440e3152d>) — zod-syntax-candidate; local schema/type.
- [scopeSchema](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-3a1377b7d05e5a12>) — zod-syntax-candidate; local schema/type.
- [EntityAgentService.list.input](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-9f59c3b8a739cf48>) — zod-syntax-candidate; local schema/type.
- [EntityAgentService.assign.input](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-288c2498837afbdb>) — zod-syntax-candidate; local schema/type.
- [EntityAgentService.retrieve.input](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-480b7b617410a2f5>) — zod-syntax-candidate; local schema/type.
- [EntityAgentService.send.input](<../symbols/files/electron/ai/agents/entity-agents.cjs.md#s-e0630af2b4eacb49>) — zod-syntax-candidate; local schema/type.

## Source inventory

| File | Role | Declarations |
| --- | --- | --- |
| [electron/ai/agents/agent-construction.cjs:1](<../../../electron/ai/agents/agent-construction.cjs#L1>) | production | 29 |
| [electron/ai/agents/agent-construction.test.cjs:1](<../../../electron/ai/agents/agent-construction.test.cjs#L1>) | test | 29 |
| [electron/ai/agents/agent-policy.cjs:1](<../../../electron/ai/agents/agent-policy.cjs#L1>) | production | 3 |
| [electron/ai/agents/agent-store.cjs:1](<../../../electron/ai/agents/agent-store.cjs#L1>) | production | 41 |
| [electron/ai/agents/agent-store.test.cjs:1](<../../../electron/ai/agents/agent-store.test.cjs#L1>) | test | 36 |
| [electron/ai/agents/assigned-chat.cjs:1](<../../../electron/ai/agents/assigned-chat.cjs#L1>) | production | 15 |
| [electron/ai/agents/construction-context.cjs:1](<../../../electron/ai/agents/construction-context.cjs#L1>) | production | 13 |
| [electron/ai/agents/entity-agent-protocol.cjs:1](<../../../electron/ai/agents/entity-agent-protocol.cjs#L1>) | production | 11 |
| [electron/ai/agents/entity-agent-protocol.test.cjs:1](<../../../electron/ai/agents/entity-agent-protocol.test.cjs#L1>) | test | 11 |
| [electron/ai/agents/entity-agents.cjs:1](<../../../electron/ai/agents/entity-agents.cjs#L1>) | production | 64 |
| [electron/ai/agents/entity-agents.test.cjs:1](<../../../electron/ai/agents/entity-agents.test.cjs#L1>) | test | 38 |
| [electron/ai/agents/entity-jurisdiction.cjs:1](<../../../electron/ai/agents/entity-jurisdiction.cjs#L1>) | production | 10 |
| [electron/ai/agents/gateway-profile.cjs:1](<../../../electron/ai/agents/gateway-profile.cjs#L1>) | production | 2 |
