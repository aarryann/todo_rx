# Feature register

The authoritative feature records for this repository. Keep IDs stable and link cross-project contracts to the owning repository. The roadmap references IDs for sequencing.

## Status meanings

- **Planned** — implementation has not started.
- **Partial** — some acceptance criteria remain unmet.
- **Needs verification** — implementation exists but required verification is outstanding.
- **Implemented** — all acceptance criteria have automated evidence or documented platform verification.
- **Dropped** — explicitly rejected or superseded.

## Evidence conventions

Paths are relative to this repository. Named tests and file references are pointers, not proof of a passing run. Existing statuses were carried forward and have not been reverified by this documentation migration. Record commands, results and blockers in the handoff or linked verification record. The [previous register](archive/feature-register-before-restructure.txt) retains the original wording and conventions.

## Records

| # | Epic | Feature ID | Category | Feature description | Acceptance criteria | Test file and ID | Implementation status |
|---|---|---|---|---|---|---|---|
| 1 | Web build | TODO-WEB-001 | Web build | Compile MicroRX source and UnoCSS assets for browser use. | Web build emits configured pages, routes, state files, styles, assets, and MicroRX-generated `server.json`/`server.mjs`; `pnpm run web:serve` runs the generated server. | `tests/build.test.mjs` — `build emits configured pages, route metadata, styles, and assets` | Partial |
| 2 | Todo and board UI | TODO-APP-001 | Todo and board UI | Provide board and todo application pages. | Board route loads with expected page title; core todo/board interactions behave correctly and persist as designed. | `tests/e2e/board.spec.js` — `adds card dynamically` (currently checks title only) | Partial |
| 3 | CLAW plugin package | TODO-PLUGIN-001 | CLAW plugin package | Produce a plugin-ready artifact for Congo from a host-managed MicroRX build. | Output includes a valid matching plugin manifest, generated pages/routes/state files and local app assets; `server.json` opts into MicroRX runtime; output does not include an app-owned `server.mjs` or a duplicate MicroRX CSR bundle; web deployment remains available. | `tests/plugin-build.test.mjs` — `plugin build emits host-managed MicroRX files without duplicate server or CSR runtime`; `tests/build.test.mjs` — `build emits configured pages, route metadata, styles, and assets` | Partial |
| 4 | Plugin deployment | TODO-PLUGIN-002 | Plugin deployment | Deploy todo_rx into Congo's user plugin directory without disturbing other apps. | Validate artifact first; atomically update only todo_rx; preserve unrelated plugins and persistent app data; rollback failed replacement. | TBD — deployment tests | Planned |
| 5 | Git hooks | TODO-DEV-001 | Git hooks | Run lightweight checks before commit and Todo RX verification before push. | Setup is repeatable and preserves other hook configurations; pre-commit checks staged whitespace; pre-push runs lint, available automated tests, and web build. | `tests/dev-workflow.test.mjs` — `hook installer is repeatable and preserves a custom hooks path`, `pre-commit rejects staged whitespace errors`, `lint checks JavaScript syntax`, `pre-push runs pnpm lint, pnpm test, and pnpm build in order`, `pre-push reports a missing pnpm executable`; `.githooks/pre-commit`, `.githooks/pre-push` | Implemented |

## Uncommitted follow-ups

Promote an item to a feature record before implementation. These entries have no delivery commitment.

| ID | Follow-up | Related feature | Promotion trigger |
|---|---|---|---|
| TODO-FOLLOW-001 | Tighten lint beyond JavaScript syntax checks. | TODO-DEV-001 | Agree on additional static analysis rules and confirm they fit the current codebase. |
| TODO-FOLLOW-002 | Plan a gradual formatting cleanup and formatter check. | TODO-DEV-001 | Choose a formatter configuration and a manageable rollout scope for the existing source. |
| TODO-FOLLOW-003 | Restore meaningful browser E2E coverage for the board and todo interactions. | TODO-APP-001 | Add and configure the E2E runner, then define observable interaction and persistence checks. |

## Design coverage map

See the [design index](design/README.md) for the relationship between design notes and feature IDs.

| Design area | Feature coverage |
|---|---|
| [Workspace](design/workspace.md) | TODO-WEB-001, TODO-DEV-001 |
| [Plugins](design/plugins.md) | TODO-PLUGIN-001–002 |
| [Runtime](design/runtime.md) | TODO-WEB-001, TODO-PLUGIN-001 |
| [Marketplace](design/marketplace.md) | TODO-PLUGIN-001–002 |
| [Security](design/security.md) | TODO-PLUGIN-002 |
| [Services](design/platform-services.md) | TODO-APP-001 |
| [Integrations](design/integrations.md) | TODO-WEB-001, TODO-PLUGIN-001–002 |
