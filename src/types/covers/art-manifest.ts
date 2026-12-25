import type { z } from 'zod'
import type { artManifestSchema } from '../../schemas/art-manifest-schema'

export type ArtManifest = z.infer<typeof artManifestSchema>
