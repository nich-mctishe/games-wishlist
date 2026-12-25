import type { Console } from '../../types/wishlist/console'
import type {
  GameConsoleGroup,
  GameConsolePill,
} from '../../types/view/game-console-group'
import type { Game } from '../../types/wishlist/game'
import { labelConsolesByOwnership } from './label-consoles-by-ownership'

// In the order of the console list, so every game shows its consoles in the
// same order. A slug that is not a known console is left out.
const toPills = (slugs: string[], consoles: Console[]): GameConsolePill[] =>
  consoles
    .filter(({ slug }) => slugs.includes(slug))
    .map(({ slug, owned }) => ({
      slug,
      label: labelConsolesByOwnership([slug], consoles)[0],
      consoleOwned: owned,
    }))

// The two rows a game's details show: where it is owned, if anywhere, and
// every console it is available on.
export function listGameConsoleGroups(
  game: Game,
  consoles: Console[]
): GameConsoleGroup[] {
  const ownedOn = game.owned ? toPills(game.ownedOn ?? [], consoles) : []

  return [
    ...(ownedOn.length > 0
      ? [{ heading: 'Owned on' as const, consoles: ownedOn }]
      : []),
    {
      heading: 'Available on' as const,
      consoles: toPills(game.consoles, consoles),
    },
  ]
}
