---
name: code-review
description: Multi-pass review of a change for correctness, accessibility, structure and security before it is presented as done.
---

### Purpose

Review every change rigorously before presenting it. Fix problems found; do
not just report them.

### Passes

#### 1. Functional correctness
- Re-read the request. Is every point addressed?
- Run the code: tests, and for UI work the page itself in a browser at a phone
  and a desktop width, in light and dark mode.
- Edge cases: empty lists, missing optional fields, bad URL parameters,
  missing art, network failure.

#### 2. Accessibility
- Interactive controls are real buttons, tabs, switches or inputs, reachable
  by keyboard, with an accessible name.
- Information is never conveyed by colour or an icon alone.
- Images are either meaningful (descriptive `alt`) or decorative (`alt=""`).

#### 3. Structure
- One function or component per file; each in the right layer
  (`.claude/rules/coding-standards.md`).
- Pure logic is in `src/lib/`; side effects only in `src/io/`.
- No duplicated logic, unused code or unused dependencies.
- **No abbreviations** in any name.

#### 4. Tests
- Every new module has a unit test with Given / When / Then; every new page
  or CLI has an integration test.
- `yarn test:coverage` and `yarn test:integration` pass.

#### 5. Security (public repository)
- No secrets, tokens, real emails or private details in code, config, tests,
  fixtures, logs or docs.
- Secrets are never in URLs or error messages.
- New workflow steps use least privilege and do not interpolate untrusted
  input into scripts.

### Protocol

- Fix any flaw a pass finds before presenting the work.
- Finish with the `linting` skill, then update the changelog.
- Provide evidence (test output, a screenshot) that the change works.
