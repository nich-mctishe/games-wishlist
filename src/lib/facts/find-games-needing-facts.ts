import type { ArtManifest } from '../../types/covers/art-manifest'
import type { Game } from '../../types/wishlist/game'
import type { GameFacts } from '../../types/facts/game-facts'
import type { GameFactsTask } from '../../types/facts/game-facts-task'

// A game is asked about when it has an IGDB match and either nothing saved,
// something saved for a different IGDB game (an override changed it), or a
// saved entry still missing a summary, genres or a time to beat. Games IGDB cannot
// fill in are therefore asked again on later runs, which picks up anything
// IGDB adds since.
export function findGamesNeedingFacts(
  games: Game[],
  manifest: ArtManifest,
  facts: GameFacts
): GameFactsTask[] {
  return games.flatMap(({ slug }) => {
    const entry = manifest[slug] as ArtManifest[string] | undefined

    if (!entry) {
      return []
    }

    const saved = facts[slug] as GameFacts[string] | undefined
    const isComplete = saved?.igdbId === entry.igdbId &&
      saved.summary !== undefined &&
      saved.genres !== undefined &&
      saved.timeToBeat !== undefined

    return isComplete ? [] : [{ slug, igdbId: entry.igdbId }]
  })
}
