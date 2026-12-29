# Todo RX delivery roadmap

This is the single planning view for Todo RX. The [feature register](feature-register.md) owns acceptance criteria and feature status. [Design notes](design/README.md) describe contracts and proposals.

## Status and horizons

- **Proposed** — direction under consideration.
- **Planned** — scope and dependencies agreed for future delivery.
- **In progress** — scoped implementation exists or is underway.
- **Blocked** — a named dependency prevents progress.
- **Complete** — exit criteria have documented verification.
- **Deferred** — intentionally postponed.
- **Dropped** — removed from scope, retained for history.

Current and Next cover near-term delivery. Future and Exploratory outcomes need feature definition before implementation. Status assessments are inherited from feature records and do not establish verified milestone completion.

## Current and next delivery

| Milestone | Horizon | Status | Exit criteria | Feature IDs | Dependencies | Design |
|---|---|---|---|---|---|---|
| M1 — Web delivery | Current | In progress | Build and serve configured pages, assets, routes and styles. | TODO-WEB-001 | Sibling MicroRX build | [Design](design/runtime.md) |
| M2 — Board experience | Current | In progress | Verify board interactions and persistence as well as page rendering. | TODO-APP-001 | M1 | [Design](design/platform-services.md) |
| M3 — Plugin payload | Current | In progress | Emit the manifest and host-managed configuration without duplicate CSR or app server files. | TODO-PLUGIN-001 | M1 | [Design](design/plugins.md) |
| M4 — Safe deployment | Next | Planned | Validate and replace only Todo RX, preserve data and roll back failed activation. | TODO-PLUGIN-002 | M3; Congo and Merrimack integration | [Design](design/marketplace.md) |
| M5 — Developer workflow | Next | In progress | Verify repeatable hooks, lint, tests and web build. | TODO-DEV-001 | None | [Design](design/workspace.md) |

## Longer-term product outcomes

| Milestone | Horizon | Status | Outcome and promotion criteria | Features | Dependencies | Design |
|---|---|---|---|---|---|---|
| F1 — Broader application verification | Future | Proposed | Restore meaningful browser interaction and persistence coverage before claiming end-to-end completion. | TODO-APP-001; TODO-FOLLOW-003 | M2 | [Integrations](design/integrations.md) |

## Uncommitted follow-ups

Promote an item to a feature record before implementation. These entries have no delivery commitment. See the [register](feature-register.md) for follow-up IDs and promotion triggers.
