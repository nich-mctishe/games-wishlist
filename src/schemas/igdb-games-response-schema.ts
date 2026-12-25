import { z } from 'zod'

export const igdbGamesResponseSchema = z.array(z.object({
  id: z.number().int(),
  name: z.string(),
  cover: z.object({ image_id: z.string().min(1) }).optional(),
}))
