import type { Game } from '../../types/wishlist/game'
import { ALL_CONSOLES } from './default-view-options'

// The library for one console: only games owned on that console, not games
// merely available there. An owned game that does not say where it is owned
// cannot be placed on a console, so it only shows under "All consoles".
export function filterGamesOwnedOnConsole<GameType extends Game>(
  games: GameType[],
  consoleSlug: string
): GameType[] {
  return consoleSlug === ALL_CONSOLES
    ? games
    : games.filter((game) => game.owned && game.ownedOn?.includes(consoleSlug))
}
