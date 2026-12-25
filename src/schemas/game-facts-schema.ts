import { z } from 'zod'
import { gameFactsEntrySchema } from './game-facts-entry-schema'
import { slugSchema } from './slug-schema'

export const gameFactsSchema = z.record(slugSchema, gameFactsEntrySchema)
