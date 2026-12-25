# todo_rx project context

todo_rx is a MicroRX application with web build/serve scripts, board and todo pages, and end-to-end coverage for board behavior. It is intended to remain a web app and later serve as a CLAW plugin example.

## Project relationships

- **MicroRX** provides the compiler, SSR/router, and browser runtime.
- **Congo** is the CLAW desktop host. Cross-project plugin artifact and bootstrap work is tracked in [Congo's feature register](../congo/CLAW-FEATURES.md), including `TODO-DEP-001` and `CON-DIST-002`.
- **Merrimack** will serve bootstrap artifacts once todo_rx has a plugin-ready package.

## Current implementation snapshot

- `microrx.json` configures source pages, route output, state output, and assets.
- `package.json` has MicroRX compile, UnoCSS, build, and Node server scripts.
- `tests/staticload.test.js` covers staticload compilation.
- `tests/e2e/board.spec.js` covers the board page title. `tests/ManualTests.md` contains manual parser synchronization checks.
- No CLAW plugin manifest or deployment script was found at the project root during setup. The app's plugin build/deployment flow remains planned.

When working on plugin packaging, preserve the browser web workflow and define a standalone artifact with a valid CLAW manifest and local assets.
