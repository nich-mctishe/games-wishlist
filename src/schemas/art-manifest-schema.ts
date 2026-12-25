import { z } from 'zod'
import { artManifestEntrySchema } from './art-manifest-entry-schema'
import { slugSchema } from './slug-schema'

export const artManifestSchema = z.record(slugSchema, artManifestEntrySchema)
