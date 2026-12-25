import type { ValidationIssue } from '../../types/validation/validation-issue'
import type { Wishlist } from '../../types/wishlist/wishlist'

export function findOwnedGamesWithoutOwnedOn(
  wishlist: Wishlist
): ValidationIssue[] {
  return wishlist.games.flatMap((game, index) =>
    game.owned && !game.ownedOn?.length
      ? [{
        code: 'owned-without-owned-on' as const,
        path: `games[${index}].ownedOn`,
        message: `"${game.slug}" is owned but does not say which console ` +
          'it is owned on',
      }]
      : []
  )
}
