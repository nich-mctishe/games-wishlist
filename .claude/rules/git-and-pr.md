# Git, commits, and pull requests

## Commits

- **Plain English, imperative mood**: `Add`, `Fix`, `Update`, `Remove`,
  `Switch`, `Refactor`. Capitalised first word, no trailing period, under 72
  characters, and no Conventional Commit prefixes.
- Messages explain *why*. Accuracy matters.
- End every commit with a co-author line naming the model that actually
  authored the change, at its own name and version:
  `Co-Authored-By: <authoring model name> <noreply@anthropic.com>`

## Branches

- Never commit to `main` directly. One branch per change; open a pull request.
- Keep pull requests small and focused: one logical change.

## Pull requests

- **Open a draft PR as soon as a branch has its first commit.** Every branch
  gets its own pull request, opened as a draft after the first push (GitHub
  cannot open one with no commits). Mark it ready for review when the work is
  done and the checks pass. Do not wait until the end to open it.
- Title: plain English, imperative, capitalised, under 72 characters.
- Body sections: Summary, Changes, Testing, Risk and rollback.
- A PR merges only when the `CI gate` check passes and review is satisfied.
- PR bodies end with:
  `🤖 Generated with [Claude Code](https://claude.com/claude-code)`

## Changelog

- Update `CHANGELOG.md` under `[Unreleased]` in the same pull request. See
  `.claude/skills/changelog/SKILL.md`.
