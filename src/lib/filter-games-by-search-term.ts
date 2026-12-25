import type { Game } from '../types/game'
import { normalizeGameName } from './normalize-game-name'

export function filterGamesBySearchTerm<GameType extends Game>(
  games: GameType[],
  searchTerm: string
): GameType[] {
  const wanted = normalizeGameName(searchTerm)

  return wanted === ''
    ? games
    : games.filter((game) => normalizeGameName(game.name).includes(wanted))
}
