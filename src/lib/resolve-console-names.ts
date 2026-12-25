import type { Console } from '../types/console'

// A slug with no matching console is shown as-is rather than hidden.
export function resolveConsoleNames(
  slugs: string[],
  consoles: Console[]
): string[] {
  return slugs.map(
    (slug) => consoles.find((candidate) => candidate.slug === slug)?.name ??
      slug
  )
}
