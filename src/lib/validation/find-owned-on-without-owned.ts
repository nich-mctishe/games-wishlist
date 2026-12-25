import type { ValidationIssue } from '../../types/validation/validation-issue'
import type { Wishlist } from '../../types/wishlist/wishlist'

export function findOwnedOnWithoutOwned(
  wishlist: Wishlist
): ValidationIssue[] {
  return wishlist.games.flatMap((game, index) =>
    !game.owned && game.ownedOn?.length
      ? [{
        code: 'owned-on-without-owned' as const,
        path: `games[${index}].ownedOn`,
        message: `"${game.slug}" has ownedOn but is not marked as owned`,
      }]
      : []
  )
}
