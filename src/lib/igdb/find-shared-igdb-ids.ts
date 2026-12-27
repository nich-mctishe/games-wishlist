import type { ArtManifest } from '../../types/covers/art-manifest'
import type { SharedCover } from '../../types/covers/shared-cover'

// Two wishlist entries resolving to the same IGDB game means one of them is
// almost certainly matched wrongly.
export function findSharedIgdbIds(manifest: ArtManifest): SharedCover[] {
  const slugsByIgdbId = new Map<number, string[]>()

  for (const [slug, { igdbId }] of Object.entries(manifest)) {
    slugsByIgdbId.set(igdbId, [...(slugsByIgdbId.get(igdbId) ?? []), slug])
  }

  return [...slugsByIgdbId.entries()]
    .filter(([, slugs]) => slugs.length > 1)
    .map(([igdbId, slugs]) => ({ igdbId, slugs }))
}
