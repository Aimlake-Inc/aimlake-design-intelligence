# Contributing to Aimlake Design Intelligence

Thank you for helping improve design intelligence for AI agents.

## What to contribute

- New or improved skills with real workflows and validation steps
- Reference documents (decision frameworks, patterns) — keep generic and reusable
- Installation docs for verified agent environments
- Fixes to `scripts/validate.mjs` failures

Do not submit proprietary customer UI, credentials, or Aimlake-internal architecture.

## Skill guidelines

1. `SKILL.md` must include YAML frontmatter with `name` and `description`.
2. Include: when to apply, workflow, decision criteria, examples, validation checklist.
3. Link to `references/` instead of duplicating long matrices.
4. Run `node scripts/validate.mjs` before opening a PR.

## Pull request process

1. Fork and create a feature branch.
2. Keep changes scoped to design intelligence (no unrelated refactors).
3. Update [CHANGELOG.md](CHANGELOG.md) under **Unreleased** for user-visible changes.
4. Ensure CI validation passes.

## Code of conduct

See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).