# Marketplace publication

## Current handoff

Run `pnpm run plugin:build` to stage `dist-plugin/`. From Merrimack, use `package:publish` with ID `todo-rx`, kind `plugin`, matching version and universal target. See [README](../../README.md) for the complete command.

Merrimack creates the ZIP, per-file manifest and catalog record. Review catalog promotion separately.

## Intended deployment

Validate before activation and preserve other plugins and user data. Publication does not establish installation success. Related records include TODO-PLUGIN-001 and TODO-PLUGIN-002.
