import { z } from 'zod'

export const artManifestEntrySchema = z.strictObject({
  igdbId: z.number().int().positive(),
  igdbName: z.string().min(1),
  imageId: z.string().min(1),
  matchKind: z.enum(['exact', 'closest', 'override']),
})
