import { z } from 'zod'
import { displayNameSchema } from './display-name-schema'
import { slugSchema } from './slug-schema'

export const consoleSchema = z.strictObject({
  name: displayNameSchema,
  slug: slugSchema,
  owned: z.boolean(),
})
