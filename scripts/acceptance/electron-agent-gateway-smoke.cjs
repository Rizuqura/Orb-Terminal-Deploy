const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { randomUUID } = require("node:crypto");
const { AgentStore } = require("../../electron/ai/agents/agent-store.cjs");
const { validateConstruction } = require("../../electron/ai/agents/agent-construction.cjs");
const { EntityAgentService } = require("../../electron/ai/agents/entity-agents.cjs");

/** Checks the retained Agent construction and assignment service after the Gateway Engine path was removed. */
async function main() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "orbistry-agent-boundary-"));
  try {
    const agents = new AgentStore(root);
    const agent = await agents.create({ name: "Boundary Agent", creationId: randomUUID() });
    const graph = agent.construction.draft;
    validateConstruction(graph, agent.id, false);
    assert.ok(graph.nodes.some((node) => node.kind === "LLM"));
    assert.equal(graph.nodes.some((node) => node.kind === "Engine"), false);
    for (const operation of ["list", "assign", "remove", "open", "send", "retrieve", "clearChat"])
      assert.equal(typeof EntityAgentService.prototype[operation], "function", operation + " remains available");
    const bridge = await fs.readFile(path.resolve("electron/preload.cjs"), "utf8");
    for (const removed of ["enginePackageCatalog", "executeEngine", "engineDefinitions"])
      assert.equal(bridge.includes(removed), false, removed + " must not be exposed");
    console.log("PASS: Agent definitions, assignment, scoped chat and Knowledge retrieval remain; Engine bridge methods are absent.");
  } finally {
    assert.ok(path.resolve(root).startsWith(path.resolve(os.tmpdir()) + path.sep));
    await fs.rm(root, { recursive: true, force: true });
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
