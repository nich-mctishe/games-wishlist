# Coding standards

Goal: code that is **consistent, modular, and readable**. Anyone can open any
file and immediately understand its responsibility.

## Consistency

- Match the style of the surrounding file and directory. ESLint is the source
  of truth: 2 spaces, no semicolons, single quotes, 80 columns, a blank line
  before `return`, kebab-case file names. Run `yarn lint --fix`.
- Prefer clear names over comments. Comment *why*, not *what*.
- **No abbreviated names.** Write `transaction`, not `txn`; `consoleSlug`, not
  `cs`; `error`, not `err`. ESLint's `id-denylist` enforces the common ones,
  but the rule is wider than the list.
- Type every function signature and exported value. No `any`.
- Data that crosses a boundary (YAML, JSON files, HTTP responses) is parsed
  with a Zod schema in `src/schemas/`. The TypeScript type is inferred from
  the schema, so the two can never drift apart.

## Modularity

- **Single responsibility.** A file does one thing. If you need "and" to
  describe it, split it.
- **One exported function, class or component per file.** A private helper may
  share a file only when there is truly no plausible need to reuse or test it
  alone. That is a hard argument to make, so default to splitting it out.
- Each layer has one job and only depends downwards:

  | Layer | Folder | Rule |
  |-------|--------|------|
  | Entry points | `tools/`, `src/app/` | Thin. Call a service and set the exit code or render. No logic |
  | Components | `src/components/<name>/index.tsx` | One component per folder, with its test beside it |
  | Hooks | `src/hooks/` | React state glue only |
  | Services | `src/services/` | Orchestrate helpers and I/O. Take their I/O as parameters |
  | Helpers | `src/lib/<theme>/` | Pure functions. No I/O, no `process.env`, no clock |
  | I/O edge | `src/io/` | Thin wrappers over the filesystem, network and process. The only place side effects live |
  | Schemas and types | `src/schemas/`, `src/types/<theme>/` | Data shapes |
  | Test support | `src/testing/` | Builders and temp-directory helpers. Never imported by production code |

- **No more than 20 files in a folder.** Count source files only: a test sits
  beside the file it tests, so it does not count. A folder that grows past 20
  is split into subfolders by **theme** (`igdb/`, `facts/`, `view/`), not by
  verb (`find-`, `parse-`): people open a file because they are working on a
  feature, so the files of one feature belong together. `yarn check:folders`
  enforces it and CI runs it. It covers `src/`, `tests/` and `tools/`.
- **No copy-paste.** Extract the third repetition into a shared helper.

## Lightweight and no unused code

- No unused code, imports, files or dependencies. Delete them instead of
  commenting them out.
- Before adding a dependency, check whether the platform or an existing
  dependency already does the job. A new dependency is mentioned in the PR.
- This is a static site: nothing may be added that needs a server at runtime
  until the roadmap says so.

## Configuration

- Everything environment-specific is an environment variable, read in one
  place (`src/lib/**/read-*.ts`) and validated there.
- Fail loudly on missing configuration: throw, don't silently default.
  Defaults are only for values that are genuinely safe, such as public URLs.
