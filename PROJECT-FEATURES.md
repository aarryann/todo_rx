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
| TODO-WEB-001 | Web build | Compile MicroRX source and UnoCSS assets for browser use. | Build emits the configured pages, routes, state files, styles, and assets; generated output can run through the web server. | `tests/staticload.test.js` — `expands staticload into todo-list-src and pipelines generated` | Partial |
| TODO-APP-001 | Todo and board UI | Provide board and todo application pages. | Board route loads with expected page title; core todo/board interactions behave correctly and persist as designed. | `tests/e2e/board.spec.js` — `adds card dynamically` (currently checks title only) | Partial |
| TODO-PLUGIN-001 | CLAW plugin package | Produce a plugin-ready artifact for Congo. | Output includes valid matching manifest, HTML entry, runtime declaration when required, and local assets; web deployment remains available. | TBD — plugin package tests | Planned |
| TODO-PLUGIN-002 | Plugin deployment | Deploy todo_rx into Congo's user plugin directory without disturbing other apps. | Validate artifact first; atomically update only todo_rx; preserve unrelated plugins and persistent app data; rollback failed replacement. | TBD — deployment tests | Planned |

## Traceability workflow

Create or update a record before implementation. Add or update appropriate unit, integration, and/or end-to-end tests. Run relevant checks where supported and record blocked platform/network checks. Update status and exact test references before reporting completion.
