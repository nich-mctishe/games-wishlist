import type { Console } from '../types/console'
import type { Game } from '../types/game'
import { ALL_CONSOLES } from './default-view-options'
import { resolveConsoleNames } from './resolve-console-names'

export function describeConsoleAvailability(
  game: Game,
  chosenConsole: string,
  consoles: Console[]
): string | undefined {
  if (game.owned && game.ownedOn?.length) {
    return `Owned on: ${resolveConsoleNames(game.ownedOn, consoles).join(', ')}`
  }

  if (chosenConsole === ALL_CONSOLES) {
    return `Available on: ${
      resolveConsoleNames(game.consoles, consoles).join(', ')
    }`
  }

  const otherConsoles = game.consoles.filter((slug) => slug !== chosenConsole)

  return otherConsoles.length > 0
    ? `Also on: ${resolveConsoleNames(otherConsoles, consoles).join(', ')}`
    : undefined
}
