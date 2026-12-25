import type { z } from 'zod'
import type {
  artManifestEntrySchema,
} from '../../schemas/art-manifest-entry-schema'

export type ArtManifestEntry = z.infer<typeof artManifestEntrySchema>
