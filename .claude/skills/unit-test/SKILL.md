---
name: unit-test
description: Write and maintain BDD-style Vitest unit tests for TypeScript helpers, services, hooks and React components, keeping coverage at or above 80%.
---

# Unit Testing Skill

> [!IMPORTANT]
> **No abbreviations**: spell out every variable, function and file name.

Unit tests are **colocated** with their source:

- `src/lib/view/sort-games.ts` → `src/lib/view/sort-games.test.ts`
- `src/components/game-card/index.tsx` → `…/game-card/index.test.tsx`

Runner: **Vitest** (`vitest.config.ts`, `jsdom`, globals on). Components use
**Testing Library**; queries go by role and accessible name, never by CSS class.

```bash
yarn test:unit          # all unit tests once
yarn test:coverage      # with the 80% gate
npx vitest src/lib/view # watch one folder
```

## BDD structure (mandatory)

```ts
describe('Testing <subject> <inputs with types>', () => {
  describe('Given <specific inputs that define the scenario>', () => {
    const input = 'a concrete value'
    let result: string | null = null

    describe('When <one action is performed>', () => {
      beforeEach(() => {
        result = functionUnderTest(input)
      })

      afterEach(() => {
        result = null
      })

      it('Then it should <expected outcome>', () => {
        expect(result).toBe('expected')
      })

      it('And it should not <undesired outcome>', () => {
        expect(result).not.toContain('other')
      })
    })
  })
})
```

### Rules

1. **`Given` is specific**: name the real values (`Given the slug "stray"`),
   never "default props". Use `Given any scenario` only if nothing varies.
2. Actions belong in the `When` block (usually its `beforeEach`), and `it`
   blocks only assert. **One exception:** a user interaction such as
   `await userEvent.click(…)` may sit inside an async `it`, because the
   interaction is itself the behaviour being checked and Testing Library needs
   it awaited. Keep it to one interaction per `it`.
3. A `beforeEach` that assigns mutable state has an `afterEach` that clears it.
4. Include at least one error or edge scenario per file.
5. Use `describe.each` for tables of inputs.
6. `clearMocks` is on globally. Give each `Given` its own mock data, and never
   share a one-shot mock (`mockResolvedValueOnce`) across several `it` blocks
   that re-run the action in `beforeEach`.

## What to mock

- **Pure helpers in `src/lib/`**: nothing.
- **Services**: pass fakes for the I/O parameters. Do not patch modules.
- **`src/io/` wrappers**: use a real temporary directory
  (`createTemporaryDirectory`) or `vi.stubGlobal('fetch', …)`.
- **Next.js server components**: `vi.mock` the service module, then
  `render(await Page())`.

## Components

```tsx
render(<ConsoleTabs consoles={consoles} selectedConsole="mac" onSelect={onSelect} />)
await userEvent.click(screen.getByRole('tab', { name: 'PlayStation 5' }))
expect(onSelect).toHaveBeenCalledWith('ps5')
```

- Prefer `getByRole` with a name. If you cannot find an element that way, the
  component is probably not accessible; fix the component.
- Use the builders in `src/testing/` (`buildGame`, `buildWishlist`, …).

## Checklist

- [ ] File colocated and named `<source>.test.ts(x)`
- [ ] Top-level `describe` names the subject and typed inputs
- [ ] Every `Given` names concrete values
- [ ] Mutable `let` values cleared in `afterEach`
- [ ] At least one error or edge scenario
- [ ] `yarn test:coverage` passes
