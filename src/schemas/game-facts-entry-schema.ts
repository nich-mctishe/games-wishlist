import { z } from 'zod'
import { timeToBeatSchema } from './time-to-beat-schema'

export const gameFactsEntrySchema = z.strictObject({
  igdbId: z.number().int().positive(),
  summary: z.string().min(1).optional(),
  genres: z.array(z.string().min(1)).min(1).optional(),
  timeToBeat: timeToBeatSchema.optional(),
})
