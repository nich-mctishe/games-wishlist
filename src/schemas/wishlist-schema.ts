import { z } from 'zod'
import { consoleSchema } from './console-schema'
import { gameSchema } from './game-schema'

export const wishlistSchema = z.strictObject({
  consoles: z.array(consoleSchema).min(1),
  games: z.array(gameSchema),
})
