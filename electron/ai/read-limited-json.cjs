const { ModelRuntimeError } = require("./model-errors.cjs");

/** Reads a bounded JSON response stream without retaining an unbounded provider body. */
async function readLimitedJson(response, limit = 65536, touch = () => {}) {
  const chunks = [];
  let size = 0;
  for await (const chunk of response.body) {
    size += chunk.byteLength;
    if (size > limit)
      throw new ModelRuntimeError("MODEL_INVALID_RESPONSE", "Provider response exceeded the configured size limit.");
    chunks.push(chunk);
    touch();
  }
  try {
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks)));
  } catch {
    throw new ModelRuntimeError("MODEL_INVALID_RESPONSE", "Provider returned invalid JSON.");
  }
}

module.exports = { readLimitedJson };
