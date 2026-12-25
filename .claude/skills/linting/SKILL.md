---
name: linting
description: Run and satisfy the project's ESLint, TypeScript and data checks before finishing any change.
---

### Purpose

Verify that changes meet the standards in `eslint.config.mjs` and
`.claude/rules/coding-standards.md`.

### Instructions

1. Before submitting any change, run:
   ```bash
   yarn lint && yarn typecheck && yarn validate
   ```
2. Fix style problems automatically with `yarn lint --fix`, then fix what
   remains by hand.
3. Never silence a rule with a disable comment to get past it. Fix the cause,
   or raise the rule with the owner.

### Key rules

- 2-space indent, no semicolons, single quotes, max 80 columns.
- A blank line before `return`.
- File names in kebab-case.
- **No abbreviations** in names (`id-denylist` catches the common ones;
  the rule is wider). Use `consoleSlug`, not `cs`; `error`, not `err`.
- React hooks rules and `next/core-web-vitals` accessibility rules come from
  `eslint-config-next`.

### Conventions

- Tests count: they are linted like production code.
- Do not leave `console.log` in `src/`. Entry points in `tools/` may print.
