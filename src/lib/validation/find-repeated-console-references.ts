import type { ValidationIssue } from '../../types/validation/validation-issue'
import type { Wishlist } from '../../types/wishlist/wishlist'

export function findRepeatedConsoleReferences(
  wishlist: Wishlist
): ValidationIssue[] {
  const issues: ValidationIssue[] = []

  wishlist.games.forEach((game, gameIndex) => {
    const references = [
      { field: 'consoles', slugs: game.consoles },
      { field: 'ownedOn', slugs: game.ownedOn ?? [] },
    ]

    references.forEach(({ field, slugs }) => {
      const seenSlugs = new Set<string>()

      slugs.forEach((slug, slugIndex) => {
        if (seenSlugs.has(slug)) {
          issues.push({
            code: 'repeated-console',
            path: `games[${gameIndex}].${field}[${slugIndex}]`,
            message: `"${game.slug}" lists console "${slug}" more than once`,
          })
        }

        seenSlugs.add(slug)
      })
    })
  })

  return issues
}
