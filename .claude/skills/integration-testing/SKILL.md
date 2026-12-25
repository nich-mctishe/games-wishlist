---
name: integration-testing
description: Write BDD integration tests: Gherkin and Cucumber for CLI pipelines against a mock server, and Vitest for the page built from the real wishlist YAML.
---

# Integration Testing Skill

> [!IMPORTANT]
> **No abbreviations**, and **no real network or credentials**. Integration
> tests must pass on a clean CI runner with no secrets.

## Two kinds

### Pipeline integration (Cucumber + Gherkin)

For anything in `tools/`. Each scenario runs the **real CLI in a child
process** inside a fresh temporary project, against a local mock of the
external services.

```
tests/integration/
  cucumber.mjs        configuration
  features/           .feature files, plain English
  steps/              step definitions, one file per feature area
  support/
    world.ts          per-scenario temp project and mock server
    mock-igdb-server.ts   fake Twitch, IGDB and image host
    run-command.ts    spawns tools/*.ts with a clean environment
```

Run: `yarn test:integration:pipeline`.

Rules:

1. Features read as behaviour for the owner, not implementation:
   `Scenario: Games that are already matched are never queried again`.
2. `Given` sets up files and the mock server, `When` runs exactly one command,
   `Then` asserts on exit code, output, files and what the mock received.
3. Steps shared by several features go in `shared.steps.ts`.
4. Commands run with an environment built from scratch (`run-command.ts`), so
   a developer's real credentials can never leak into a test.
5. The command's working directory is the temporary project, so a real
   `.env.local` in the repository is never read.
6. Cover failure paths: bad input, missing credentials, a service that errors,
   partial success.

### UI integration (Vitest)

For pages. `tests/integration/ui/` renders the real page against the real
`config/wishlist.yaml`, with real validation and real components, and drives
it like a visitor (`userEvent`, URL state).

Run: `yarn test:integration:ui`.

Rules:

1. Derive expected values from the data (`wishlist.games.filter(…)`) rather
   than hard-coding counts, so adding a game does not break the test.
2. Use the same Given / When / Then nesting as the unit-test skill.
3. Reset `window.history` in `afterEach`.
4. Test keyboard use as well as the mouse.

## Checklist

- [ ] Every new CLI or pipeline stage has scenarios, including failures
- [ ] Every new page or route has a UI integration test
- [ ] No test needs network access or real secrets
- [ ] `yarn test:integration` passes
