import type { Console } from '../../types/wishlist/console'

// Console names, with "(wishlist)" after the ones that are not owned. A slug
// with no matching console is shown as-is rather than hidden.
export function labelConsolesByOwnership(
  slugs: string[],
  consoles: Console[]
): string[] {
  return slugs.map((slug) => {
    const match = consoles.find((candidate) => candidate.slug === slug)

    if (!match) {
      return slug
    }

    return match.owned ? match.name : `${match.name} (wishlist)`
  })
}
