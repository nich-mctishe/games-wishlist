import type { z } from 'zod'
import type { igdbOverridesSchema } from '../../schemas/igdb-overrides-schema'

export type IgdbOverrides = z.infer<typeof igdbOverridesSchema>
