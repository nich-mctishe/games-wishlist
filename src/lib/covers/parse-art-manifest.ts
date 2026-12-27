import { artManifestSchema } from '../../schemas/art-manifest-schema'
import type { ArtManifest } from '../../types/covers/art-manifest'

export function parseArtManifest(text: string): ArtManifest {
  return artManifestSchema.parse(JSON.parse(text))
}
