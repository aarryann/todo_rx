# todo_rx feature register

Track Todo RX-owned application, web delivery, and plugin artifact work here. Congo's host and bootstrap lifecycle remain tracked in Congo's register.

## Status meanings

- **Implemented**: criteria are met and covered by automated tests or documented verification.
- **Partial**: some criteria are implemented, with known gaps.
- **Planned**: not implemented.
- **Needs verification**: implementation exists but needs runtime/platform confirmation.
- **Dropped**: rejected or superseded.

| Feature ID | Category | Feature description | Acceptance criteria | Test file and ID | Implementation status |
|---|---|---|---|---|---|
| TODO-WEB-001 | Web build | Compile MicroRX source and UnoCSS assets for browser use. | Web build emits configured pages, routes, state files, styles, assets, and MicroRX-generated `server.json`/`server.mjs`; `pnpm run web:serve` runs the generated server. | `tests/build.test.mjs` — `build emits configured pages, route metadata, styles, and assets` | Partial |
| TODO-APP-001 | Todo and board UI | Provide board and todo application pages. | Board route loads with expected page title; core todo/board interactions behave correctly and persist as designed. | `tests/e2e/board.spec.js` — `adds card dynamically` (currently checks title only) | Partial |
| TODO-PLUGIN-001 | CLAW plugin package | Produce a plugin-ready artifact for Congo from a host-managed MicroRX build. | Output includes a valid matching plugin manifest, generated pages/routes/state files and local app assets; `server.json` opts into MicroRX runtime; output does not include an app-owned `server.mjs` or a duplicate MicroRX CSR bundle; web deployment remains available. | `tests/plugin-build.test.mjs` — `plugin build emits host-managed MicroRX files without duplicate server or CSR runtime`; `tests/build.test.mjs` — `build emits configured pages, route metadata, styles, and assets` | Partial |
| TODO-PLUGIN-002 | Plugin deployment | Deploy todo_rx into Congo's user plugin directory without disturbing other apps. | Validate artifact first; atomically update only todo_rx; preserve unrelated plugins and persistent app data; rollback failed replacement. | TBD — deployment tests | Planned |
| TODO-DEV-001 | Git hooks | Run lightweight checks before commit and Todo RX verification before push. | Setup is repeatable and preserves other hook configurations; pre-commit checks staged whitespace; pre-push runs lint, available automated tests, and web build. | `tests/dev-workflow.test.mjs` — `hook installer is repeatable and preserves a custom hooks path`, `pre-commit rejects staged whitespace errors`, `lint checks JavaScript syntax`, `pre-push runs pnpm lint, pnpm test, and pnpm build in order`, `pre-push reports a missing pnpm executable`; `.githooks/pre-commit`, `.githooks/pre-push` | Implemented |

## Follow-up backlog

These items are tracked for later consideration and are not feature commitments. Promote an item into the feature table before implementation, with observable acceptance criteria and test references.

| Backlog ID | Follow-up | Related feature | Promotion trigger |
|---|---|---|---|
| TODO-FOLLOW-001 | Tighten lint beyond JavaScript syntax checks. | TODO-DEV-001 | Agree on additional static analysis rules and confirm they fit the current codebase. |
| TODO-FOLLOW-002 | Plan a gradual formatting cleanup and formatter check. | TODO-DEV-001 | Choose a formatter configuration and a manageable rollout scope for the existing source. |
| TODO-FOLLOW-003 | Restore meaningful browser E2E coverage for the board and todo interactions. | TODO-APP-001 | Add and configure the E2E runner, then define observable interaction and persistence checks. |

## Traceability workflow

Create or update a record before implementation. Add or update appropriate unit, integration, and/or end-to-end tests. Run relevant checks where supported and record blocked platform/network checks. Update status and exact test references before reporting completion.
