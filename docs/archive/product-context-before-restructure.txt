# todo_rx project context

todo_rx is a MicroRX application with web build/serve scripts, board and todo pages, and end-to-end coverage for board behavior. It is intended to remain a web app and later serve as a CLAW plugin example.

## Project relationships

- **MicroRX** provides the compiler, SSR/router, and browser runtime.
- **Congo** is the CLAW desktop host. Cross-project plugin artifact and bootstrap work is tracked in [Congo's feature register](../congo/CLAW-FEATURES.md), including `TODO-DEP-001` and `CON-DIST-002`.
- **Merrimack** will serve bootstrap artifacts once todo_rx has a plugin-ready package.

## Current implementation snapshot

- `microrx.json` configures source pages, route output, state output, and assets.
- `package.json` has separate web and CLAW plugin build targets. MicroRX generates `server.mjs` for the web build; the plugin build emits `server.json` for Congo's host-managed Node HTTP worker and does not include an app-owned server entry or a duplicate CSR runtime.
- Active web and plugin outputs are generated from `microrx.json` and `microrx.plugin.json` by the installed MicroRX CLI; the removed hand-written SSR servers are no longer part of the project.
- The MicroRX dependency is a local `link:../microrx`; avoid machine-specific global pnpm overrides. Merrimack's `package:publish` consumes `dist-plugin/` to create the ZIP and integrity metadata.
- `tests/staticload.test.js` covers staticload compilation.
- `tests/e2e/board.spec.js` covers the board page title. `tests/ManualTests.md` contains manual parser synchronization checks.
- The CLAW plugin build produces a host-managed payload, but Congo's Marketplace installation and MicroRX worker lifecycle are not implemented yet. Keep the plugin output and web output as separate targets.

When working on plugin packaging, preserve the browser web workflow and define a standalone artifact with a valid CLAW manifest and local assets.
