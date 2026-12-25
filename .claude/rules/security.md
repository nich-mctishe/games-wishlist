# Security

This repository is **public**, and so are its commit history, issues, pull
requests and CI logs.

## Secrets

- **Never commit secrets**: no API keys, client secrets, tokens, or `.env`
  files. Only `.env.example`, which holds names and no values, is tracked.
- Real values live in `.env.local` (git-ignored) for local work, and in GitHub
  Actions secrets for CI. Only true credentials become secrets; ordinary
  configuration is a plain `env:` entry in the workflow.
- If a secret is ever committed, **rotate it immediately**. Deleting the file
  or the commit is not enough: it stays in history and in forks.
- Secrets travel in request bodies or headers, never in URLs. Error messages
  and logs must never contain a secret or a query string
  (`src/io/describe-request-location.ts`).

## CI

- Workflows request the least permission they need (`permissions:` at the top).
- Untrusted text, such as workflow inputs, issue titles and branch names, is
  passed through `env:` and never interpolated into a `run:` script.
- Third-party actions are pinned to a major version at minimum; prefer the
  `actions/*` organisation. Dependabot keeps them current.
- Workflows that use secrets never run on pull requests from forks.

## Data

- The wishlist is public by design. Do not put anything private in
  `config/`: no account names, emails, or purchase details.

## Later: price alerts and home-sso

- Alert thresholds and notification targets (for example a push topic) are
  private and belong in secrets or a private store, not in `config/`.
- Anything that must be private waits for the home-sso phase in
  `ROADMAP.md`. Do not invent ad hoc authentication for a static site.
