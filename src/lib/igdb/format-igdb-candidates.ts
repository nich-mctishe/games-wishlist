import type { Console } from '../../types/wishlist/console'
import type { IgdbGame } from '../../types/igdb/igdb-game'

const MILLISECONDS_PER_SECOND = 1000

function formatYear(releaseDate: number | undefined): string {
  return releaseDate === undefined
    ? 'no release date'
    : String(new Date(releaseDate * MILLISECONDS_PER_SECOND).getUTCFullYear())
}

function formatConsoles(game: IgdbGame, consoles: Console[]): string {
  const matching = consoles
    .filter(({ igdbPlatformIds }) =>
      (igdbPlatformIds ?? []).some((id) => game.platforms?.includes(id))
    )
    .map(({ slug }) => slug)

  return matching.length > 0 ? matching.join(', ') : 'none of your consoles'
}

// One line per candidate, in the order given: id, title, kind of release,
// year and which of the wishlist's consoles it was released on.
export function formatIgdbCandidates(
  candidates: IgdbGame[],
  consoles: Console[]
): string[] {
  return candidates.map((game) =>
    `${game.id}  ${game.name}  [${game.game_type?.type ?? 'unknown type'}, ` +
    `${formatYear(game.first_release_date)}]  ${formatConsoles(game, consoles)}`
  )
}
