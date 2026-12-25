# Testing

**Everything is unit tested and integration tested.** Untested code does not
merge.

## Principles

- **Design for testability.** Side effects live in `src/io/` and are passed
  into services as parameters, so tests hand in fakes. Pure logic in
  `src/lib/` needs no mocks at all.
- **A test per module.** Each `foo.ts` has `foo.test.ts` beside it; each
  component folder has `index.test.tsx`.
- **Fast and hermetic.** Unit tests never touch the network or real
  credentials. Filesystem tests use a temporary directory from
  `src/testing/create-temporary-directory.ts`.
- **Integration tests are not optional.** A new page needs a UI integration
  test; a new CLI or pipeline stage needs a Cucumber scenario.
- A bug fix starts with a failing test that reproduces it.
- Never mark work complete with failing or skipped tests.

## BDD everywhere

All tests use Given / When / Then, in the nested `describe` form from
`.claude/skills/unit-test/SKILL.md`:

```ts
describe('Testing sortGames games:Game[] sortBy:SortKey', () => {
  describe('Given sort by name', () => {
    describe('When the games are sorted', () => {
      it('Then it should be alphabetical', () => {})
    })
  })
})
```

- `Given` names the concrete inputs, never "default props".
- Only `When` blocks run the action. `it` blocks assert.
- A `beforeEach` that sets mutable state has an `afterEach` that clears it.
- Scenario titles describe behaviour in plain English, not implementation.
- Integration pipelines use Gherkin `.feature` files; see
  `.claude/skills/integration-testing/SKILL.md`.

## The three levels

| Level | Where | Runner | Command |
|-------|-------|--------|---------|
| Unit | `src/**/*.test.ts(x)` | Vitest + Testing Library | `yarn test:unit` |
| UI integration | `tests/integration/ui/` | Vitest, real YAML and real components | `yarn test:integration:ui` |
| Pipeline integration | `tests/integration/features/` | Cucumber, real CLI processes against a local mock server | `yarn test:integration:pipeline` |

## Coverage gate

CI fails if unit-test coverage drops below **80%** for statements, branches,
functions or lines (`yarn test:coverage`). The entry points in `tools/` and
`src/app/layout.tsx` are covered by the integration tests instead.
