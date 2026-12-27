import type { GameFacts } from '../../types/facts/game-facts'
import type { GameWithArt } from '../../types/wishlist/game-with-art'

export function attachGameFacts(
  games: GameWithArt[],
  facts: GameFacts
): GameWithArt[] {
  return games.map((game) => {
    const entry = facts[game.slug] as GameFacts[string] | undefined

    return entry
      ? {
        ...game,
        ...(entry.summary && { summary: entry.summary }),
        ...(entry.genres && { genres: entry.genres }),
        ...(entry.timeToBeat && { timeToBeat: entry.timeToBeat }),
      }
      : game
  })
}
