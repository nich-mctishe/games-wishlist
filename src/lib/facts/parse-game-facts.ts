import { gameFactsSchema } from '../../schemas/game-facts-schema'
import type { GameFacts } from '../../types/facts/game-facts'

export function parseGameFacts(text: string): GameFacts {
  return gameFactsSchema.parse(JSON.parse(text))
}
