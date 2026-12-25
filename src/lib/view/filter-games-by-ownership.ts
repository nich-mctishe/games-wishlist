import type { Game } from '../../types/wishlist/game'
import type { OwnershipFilter } from '../../types/view/view-options'

export function filterGamesByOwnership<GameType extends Game>(
  games: GameType[],
  ownership: OwnershipFilter
): GameType[] {
  if (ownership === 'library') {
    return games.filter((game) => game.owned)
  }

  if (ownership === 'wishlist') {
    return games.filter((game) => !game.owned)
  }

  return games
}
