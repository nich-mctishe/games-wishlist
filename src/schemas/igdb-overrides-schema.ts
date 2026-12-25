import { z } from 'zod'
import { slugSchema } from './slug-schema'

export const igdbOverridesSchema = z.record(
  slugSchema,
  z.number().int().positive()
)
