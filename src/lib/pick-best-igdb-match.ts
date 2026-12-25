import type { ArtManifestEntry } from '../types/art-manifest-entry'
import type { IgdbGame } from '../types/igdb-game'
import { normalizeGameName } from './normalize-game-name'

function toEntry(
  candidate: IgdbGame,
  matchKind: ArtManifestEntry['matchKind']
): ArtManifestEntry {
  return {
    igdbId: candidate.id,
    igdbName: candidate.name,
    imageId: candidate.cover!.image_id,
    matchKind,
  }
}

// An exact (normalised) name match is trusted. Otherwise the top result with a
// cover is used but flagged "closest" so a human reviews it.
export function pickBestIgdbMatch(
  gameName: string,
  candidates: IgdbGame[]
): ArtManifestEntry | undefined {
  const withCover = candidates.filter((candidate) => candidate.cover)
  const wanted = normalizeGameName(gameName)
  const exact = withCover.find(
    (candidate) => normalizeGameName(candidate.name) === wanted
  )

  if (exact) {
    return toEntry(exact, 'exact')
  }

  return withCover.length > 0 ? toEntry(withCover[0], 'closest') : undefined
}
