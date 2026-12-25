import { z } from 'zod'
import { displayNameSchema } from './display-name-schema'
import { slugSchema } from './slug-schema'

export const consoleSchema = z.strictObject({
  name: displayNameSchema,
  slug: slugSchema,
  owned: z.boolean(),
  // IGDB platform ids, used only to pick the right release when fetching
  // cover art. Find them with `yarn art:search`.
  igdbPlatformIds: z.array(z.number().int().positive()).min(1).optional(),
})
