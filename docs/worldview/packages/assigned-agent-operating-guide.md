# Assigned Agent operating guide

Assigned Agents remain available for scoped Entity chat. A reusable Agent definition can have separate assignments, but each assignment belongs to exactly one Entity and has its own transcript.

## Assign and chat

1. Open an Entity in WorldView and use its assigned-agent manager.
2. Select an existing Agent or create one in the Agent workspace.
3. Configure its model, personality and supported construction nodes, then save and apply.
4. Open the assigned Agent and send a message. Assignment chat is scoped to that Entity and retains its history.

The former Universe-wide orchestration chat is inactive. The **Ask through Gateway** control opens the selected Entity's direct assigned chat; it does not dispatch work to other Entities.

## Entity knowledge access

A connected Knowledge node enables the Agent to retrieve indexed material for its assigned Entity. Backend Identity is refreshed from the current applied index and sources before chat as needed. Retrieved text is attributed and treated as untrusted source content.

Connectors expose relationship metadata only. A relationship does not grant access to another Entity's documents, Backend Identity or private state. Connector data exchange and operation execution are unavailable.

## History and privacy

Assignments and reusable Agent definitions are stored separately. Deleting an assigned chat clears its conversation while preserving source files and the assignment. Removing an assignment does not delete the reusable Agent definition.

Model requests include the selected Agent instructions, current message, bounded conversation history and authorized Entity knowledge. Provider credentials remain in the Electron main process and encrypted profile storage.