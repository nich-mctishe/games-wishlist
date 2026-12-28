import type { GameConsolePill } from '../../types/view/game-console-group'

// Says in words what a pill shows, so its meaning never depends on colour
// alone: whether the game is owned on that console, and whether the console is.
export function describeConsolePill(
  pill: GameConsolePill,
  gameOwnedHere: boolean
): string {
  if (gameOwnedHere) {
    return `${pill.label}: you own this game here`
  }

  if (pill.consoleOwned) {
    return `${pill.label}: you have the console, not this game`
  }

  return pill.label
}
