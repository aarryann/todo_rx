# Architecture

## Boundaries

Todo RX owns application pages, data and build targets. MicroRX owns compilation and rendering. Congo owns the desktop host and Merrimack owns package publication.

## Application and hosting

Source pages live in `src/`, including board, todo and component files. `microrx.json` configures the web build. The generated `dist/server.mjs` serves the web target.

## Runtime lifecycle

`microrx.plugin.json` selects Node HTTP, loopback port 0 and host-provided CSR. `scripts/build-plugin.mjs` builds `dist-plugin/` and copies `plugin.manifest.json` to `manifest.json`. Congo launches the worker.

## Data ownership

The application owns source data and bindings. Generated output is replaceable. Persistent user data and installation lifecycle need an explicit host integration contract.

## Security boundaries

The plugin manifest identifies the entry and runtime config. The publisher validates package metadata; Congo validates installation paths and permissions. Avoid embedding secrets in source data or generated assets.

## Future decisions

Define deployment rollback and data retention before implementing automatic installation. Verify browser interactions and persistence with meaningful tests.

## System layers

MicroRX compiles source into pages and state. UnoCSS generates styles. Separate web and plugin outputs support browser serving and host-managed execution. Merrimack packages the plugin for distribution.

See [design notes](design/README.md) for detailed contracts.
