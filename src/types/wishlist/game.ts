import type { z } from 'zod'
import type { gameSchema } from '../../schemas/game-schema'

export type Game = z.infer<typeof gameSchema>
