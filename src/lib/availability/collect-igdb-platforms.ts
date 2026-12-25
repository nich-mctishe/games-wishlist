import type { IgdbGame } from '../../types/igdb/igdb-game'

// Every platform a game can be played on: its own, plus those of its ports
// and remasters. IGDB lists a mobile port or a remaster as a separate game, so
// the platforms of the main entry alone understate where it is available.
export function collectIgdbPlatforms(game: IgdbGame): number[] {
  const platforms = [
    ...(game.platforms ?? []),
    ...[...(game.ports ?? []), ...(game.remasters ?? [])]
      .flatMap((release) => release.platforms ?? []),
  ]

  return [...new Set(platforms)]
}
