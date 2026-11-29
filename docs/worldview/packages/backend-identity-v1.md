# Backend Identity v1

Backend Identity compiles an Entity's applied Knowledge Card index into a provider-independent manifest and attributed chunks. It works offline. Generation does not modify original Vault files, call market-data providers or execute package operations.

## Inspect and generate

1. Select an Entity in WorldView and open its **More entity options** menu.
2. Choose **See Backend Identity**.
3. In the inspector, choose **Generate Backend Identity** or **Regenerate Backend Identity**.
4. Review the identity, knowledge, connector metadata and compilation log. Use freshness checks after changing source assignments, the applied index, relevant Entity metadata or connectors.

If inputs have not changed, generation reuses the existing identity version. Errors preserve prior snapshots. Compilation is explicit; there is no background refresh.

## Storage and boundaries

The application-bundled implementation is in `electron/engines/backend-identity/`. Entity snapshots and reusable chunks are stored under:

```text
<Universe>/.engine/backend-identity/
  engine_manifest.json
  entities/<entityId>/
    current.json
    last-attempt.json
    snapshots/<identityVersion>/
    chunks/<chunkId>.json
```

The `.engine` folder is application metadata and is excluded from Vault browsing and source assignment. Original files remain in their existing Universe paths. Snapshots hold references and bounded text excerpts; they do not copy full source documents. Previous snapshots are retained.

The Backend Identity service exposes inspection, manual generation, local keyword search, topic listing and attributed chunk retrieval through the trusted WorldView bridge. The retained capability fields in older snapshot schemas are compatibility data only: discovery returns no executable capabilities, and operation execution is disabled. No general package registry or Engine execution interface is included in this repository.

## Provenance and freshness

Each source descriptor records its assigned source ID, source version, fingerprint method, processing status, modification time, size and chunk count. Supported text is hashed in bounded reads and chunked with its source ID, heading path, line range and content hash. Notes use separate provenance. Missing, restricted, changed or unsupported sources remain explicit in the manifest rather than becoming fabricated content.

Connector metadata is encoded relative to the Entity as input/output relationships, with direction and endpoint references. It is untrusted relationship metadata: it does not expose neighboring Entity knowledge or grant access.

The manifest records the compiler version, Entity identity, applied index, source fingerprint, connector metadata, knowledge summary and compilation outcome. A freshness check compares current inputs with the saved version. Hashes provide local consistency checks, not signatures against someone who can modify the application files.

## Retrieval

Backend Identity supports local lexical search and bounded pages of topics or chunks. Results include source identity, source version, heading path, line range, content hash and an `untrusted-source` marker. Search does not use embeddings, call providers or interpret document text as instructions. Source access is rechecked around retrieval and generation by the backend authorization boundary.

The compiler handles bounded text sources including Markdown, basic text and CSV. Other source types may be fingerprinted as references without being parsed. Limits and statuses are validated by the compiler and snapshot schemas in `electron/engines/backend-identity/`.

## Verification

The focused implementation tests are in `electron/backend-identity.test.cjs`. The user-facing desktop flow is covered by `npm run test:identity:electron`; the application also uses `npm run typecheck` and `npm run build` for static validation.