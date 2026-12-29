# Todo RX agent instructions

## Project and reading order

Todo RX is a MicroRX application with a web build and a host-managed CLAW plugin payload.

At session start, read [product context](docs/product-context.md), [handoff](docs/handoff.md) and the relevant [feature records](docs/feature-register.md). Consult the [roadmap](docs/roadmap.md) for sequencing and [architecture](docs/architecture.md) for technical decisions. Read the relevant [design notes](docs/design/README.md) for contracts and proposals. Inspect the working tree and relevant code before editing.

## Commands

Use pnpm 10.24.0 and Node.js. See [README](README.md) for setup and platform details.

- Install: `pnpm install` with the sibling MicroRX checkout
- Web build: `pnpm run web:build`
- Web server: `pnpm run web:serve`
- Development: `pnpm dev`
- Plugin payload: `pnpm run plugin:build`
- Lint: `pnpm lint`
- Tests: `pnpm test`
- Targeted tests: `node --test tests/plugin-build.test.mjs`

## Feature workflow

1. Locate the feature ID and read its description, acceptance criteria and test references. Create or update the record before implementing newly identified feature work. Keep IDs stable and criteria observable.
2. Inspect code and dependencies. Implement the smallest change that meets the criteria. Preserve unrelated work.
3. Add or update appropriate unit, integration or end-to-end tests. Link exact test paths and names in the register. Run targeted tests after code edits and broader checks when relevant.
4. Record failed or unavailable verification and its reason. Use the register's status vocabulary. Mark Implemented only when all criteria have automated evidence or documented platform verification.
5. Update architecture and design notes for material decisions, the roadmap for sequencing changes and the README for developer-facing changes. Preserve important rationale and superseded proposals with clear labels.

## Traceability across sessions

**Product → Milestone → Feature → Design → Code and tests → Verification → Status → Handoff**

1. Find the milestone and its exit criteria in [the roadmap](docs/roadmap.md). Identify the feature ID and dependencies.
2. Read the feature record and relevant [design notes](docs/design/README.md).
3. Inspect the working tree, code and tests. Implement against the feature criteria and link exact test paths and names.
4. Run relevant checks. Record commands, results, platform and blockers. Update feature and milestone status from evidence.
5. Leave a checkpoint in [the handoff](docs/handoff.md) with milestone and feature IDs, relevant files, verification results, remaining work and the next action.

Reconcile stale checkpoints with the working tree and test evidence before continuing. A new session should be able to resume without prior chats.

## Session handoff

Read `docs/handoff.md` when resuming. Update it when pausing, switching models or finishing meaningful work. Record active work, completed and remaining work, verification results, blockers, modified files and the next concrete action. Distinguish pre-existing changes from your own.

## Conventions and safety

- Follow the repository's module conventions and use explicit error handling.
- Keep diffs scoped. Preserve unrelated work.
- Do not commit secrets or modify .env files.
- Explain material architectural changes and obtain approval before changing an agreed direction.
- Preserve separate web and plugin builds. Keep persistent application data independent of generated output.
