import type { Game } from '../../types/wishlist/game'
import { normalizeGameName } from '../text/normalize-game-name'

export function filterGamesBySearchTerm<GameType extends Game>(
  games: GameType[],
  searchTerm: string
): GameType[] {
  const wanted = normalizeGameName(searchTerm)

  return wanted === ''
    ? games
    : games.filter((game) => normalizeGameName(game.name).includes(wanted))
}
