import { z } from 'zod'

export const igdbTimeToBeatsResponseSchema = z.array(z.object({
  game_id: z.number().int(),
  hastily: z.number().optional(),
  normally: z.number().optional(),
  completely: z.number().optional(),
  count: z.number().optional(),
}))
