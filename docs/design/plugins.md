# Plugin model

## Current payload

`plugin.manifest.json` is copied to `dist-plugin/manifest.json`. The ID is `todo-rx`, entry is `board/index.html`, and runtime type is `microrx` with `server.json` and a dedicated worker.

The plugin build includes generated pages, routes, state and styles. It omits an app-owned server and duplicate framework CSR files.

## Intended deployment

Validate the payload before replacing only Todo RX. Preserve unrelated plugins and persistent data. Roll back a failed activation. Congo owns installation and worker lifecycle.

Related records include TODO-PLUGIN-001 and TODO-PLUGIN-002.
