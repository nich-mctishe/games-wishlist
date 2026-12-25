import type { ValidationIssue } from '../../types/validation/validation-issue'
import type { Wishlist } from '../../types/wishlist/wishlist'

export function findUnknownConsoleReferences(
  wishlist: Wishlist
): ValidationIssue[] {
  const knownSlugs = new Set(wishlist.consoles.map(({ slug }) => slug))
  const issues: ValidationIssue[] = []

  wishlist.games.forEach((game, gameIndex) => {
    const references = [
      { field: 'consoles', slugs: game.consoles },
      { field: 'ownedOn', slugs: game.ownedOn ?? [] },
    ]

    references.forEach(({ field, slugs }) => {
      slugs.forEach((slug, slugIndex) => {
        if (knownSlugs.has(slug)) {
          return
        }

        issues.push({
          code: 'unknown-console',
          path: `games[${gameIndex}].${field}[${slugIndex}]`,
          message: `"${game.slug}" refers to console "${slug}", ` +
            'which is not defined in consoles',
        })
      })
    })
  })

  return issues
}
