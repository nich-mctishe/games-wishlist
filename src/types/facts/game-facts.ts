import type { z } from 'zod'
import type { gameFactsSchema } from '../../schemas/game-facts-schema'

export type GameFacts = z.infer<typeof gameFactsSchema>
