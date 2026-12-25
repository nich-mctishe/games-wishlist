import type { Game } from '../../types/wishlist/game'
import { ALL_CONSOLES } from './default-view-options'

export function filterGamesByConsole<GameType extends Game>(
  games: GameType[],
  consoleSlug: string
): GameType[] {
  return consoleSlug === ALL_CONSOLES
    ? games
    : games.filter((game) => game.consoles.includes(consoleSlug))
}
