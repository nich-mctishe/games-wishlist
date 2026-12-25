---
name: changelog
description: Maintain CHANGELOG.md following the Keep a Changelog format.
---

### Purpose

Record every notable change in a clear, human-readable form.

### Instructions

1. Read the existing entries first and match their tone.
2. Add this change's entries under `## [Unreleased]`.
3. Group them under: `Added`, `Changed`, `Deprecated`, `Removed`, `Fixed`,
   `Security`.
4. One bullet per change. Say **why** when it is not obvious, and speak to the
   benefit for the owner of the site, not to git details.
5. Newest version at the top, below the header. Follow SemVer.

### Action protocol

At the end of a significant change:

1. Run the `linting` and `code-review` skills.
2. Update `[Unreleased]`.
3. Commit (when asked) following `.claude/rules/git-and-pr.md`.
