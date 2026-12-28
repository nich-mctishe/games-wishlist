import type { ValidationIssue } from '../../types/validation/validation-issue'
import type { Wishlist } from '../../types/wishlist/wishlist'

export function findOwnedOnUnsupportedConsoles(
  wishlist: Wishlist
): ValidationIssue[] {
  const issues: ValidationIssue[] = []

  wishlist.games.forEach((game, gameIndex) => {
    game.ownedOn?.forEach((slug, slugIndex) => {
      if (game.consoles.includes(slug)) {
        return
      }

      issues.push({
        code: 'owned-on-unsupported-console',
        path: `games[${gameIndex}].ownedOn[${slugIndex}]`,
        message: `"${game.slug}" is owned on "${slug}", which is not one ` +
          'of its consoles',
      })
    })
  })

  return issues
}
