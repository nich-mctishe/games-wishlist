import type { Game } from '../types/game'

export function filterOutOwnedGames<GameType extends Game>(
  games: GameType[],
  hideOwned: boolean
): GameType[] {
  return hideOwned ? games.filter((game) => !game.owned) : games
}
