# Runtime lifecycle

## Web target

`microrx.json` selects the Express adapter and local port 3000. The compiler generates `dist/server.mjs` and the web target includes client runtime assets.

## Host-managed target

`microrx.plugin.json` selects Node HTTP, loopback host and port 0. `clientRuntime: "host"` leaves shared CSR files to the installed MicroRX runtime. Congo launches the dedicated worker and owns recovery.

Verify the web and plugin targets independently. Related records include TODO-WEB-001 and TODO-PLUGIN-001.
