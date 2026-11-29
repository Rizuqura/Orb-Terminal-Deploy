# Knowledge Card indexing

Knowledge Cards organize files assigned to an Entity. Index declarations refer to those assigned source IDs; they do not copy or modify the original files.

## Apply an index

1. Select an Entity in WorldView and open its Knowledge Card.
2. Assign local files to the Entity if needed.
3. Choose **Write Index**, add section headings and source declarations, then validate.
4. Choose **Apply Index** to update the active Knowledge Card sections.

A section begins with `# ` followed by a unique heading. A local file reference uses `source: path/from/assigned/source/ID`. Copy the exact source ID, including case and spaces. Image groups may use the `carousel` or `timeline` view forms supported by the editor. Invalid declarations leave the previous applied index intact.

## Supported source views

Markdown, CSV, PDF, PNG and JPG sources use the local preview and source navigation paths. Image groups can present carousels or timelines. Unsupported file types remain available through **Locate Original** when the source association permits it.

## Backend Identity

Use the Entity menu's **See Backend Identity** action to inspect or generate a derived view of the applied index. Compilation is local and explicit. It creates attributed snapshots and chunks in the reserved `.engine/backend-identity` store; it does not call external data providers or execute package operations. See the [Backend Identity guide](packages/backend-identity-v1.md) for schemas, freshness and retrieval behavior.

## Source integrity

Indexing and Backend Identity refer back to assigned Universe sources. Removing an association does not remove the original file. Reassign a source or update the index if an applied declaration points to a source that is no longer assigned.