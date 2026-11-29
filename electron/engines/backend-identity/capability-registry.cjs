/** Backend Identity is read-only and compiles only human-authored source references. */
function discoverCapabilities() {
  return [];
}

async function executeCapability() {
  throw new Error("Backend Identity does not execute operations.");
}

function isReadOnlyOperation() {
  return false;
}

module.exports = { discoverCapabilities, executeCapability, isReadOnlyOperation };
