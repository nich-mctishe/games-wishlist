import { z } from 'zod'
import { displayNameSchema } from './display-name-schema'
import { slugSchema } from './slug-schema'

export const gameSchema = z.strictObject({
  name: displayNameSchema,
  slug: slugSchema,
  consoles: z.array(slugSchema).min(1),
  owned: z.boolean(),
  played: z.boolean(),
  ownedOn: z.array(slugSchema).min(1).optional(),
})
