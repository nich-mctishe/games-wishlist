import type { ArtManifest } from '../../types/covers/art-manifest'

// Sorted keys keep the committed file stable, so a refresh produces a diff
// containing only what actually changed.
export function serializeArtManifest(manifest: ArtManifest): string {
  const sorted = Object.fromEntries(
    Object.entries(manifest).sort(([first], [second]) =>
      first.localeCompare(second)
    )
  )

  return `${JSON.stringify(sorted, null, 2)}\n`
}
