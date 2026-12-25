import { z } from 'zod'

const relatedReleaseSchema = z.object({
  platforms: z.array(z.number().int()).optional(),
})

export const igdbGamesResponseSchema = z.array(z.object({
  id: z.number().int(),
  name: z.string(),
  summary: z.string().optional(),
  genres: z.array(z.object({ name: z.string().min(1) })).optional(),
  cover: z.object({ image_id: z.string().min(1) }).optional(),
  game_type: z.object({ type: z.string() }).optional(),
  first_release_date: z.number().optional(),
  platforms: z.array(z.number().int()).optional(),
  ports: z.array(relatedReleaseSchema).optional(),
  remasters: z.array(relatedReleaseSchema).optional(),
}))
