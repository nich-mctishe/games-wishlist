import type { ArtManifestEntry } from '../../types/covers/art-manifest-entry'
import type { IgdbGame } from '../../types/igdb/igdb-game'
import { rankIgdbCandidates } from './rank-igdb-candidates'

// The best-ranked candidate with a cover is used. It is trusted ("exact")
// only when its title matches, it is a playable release rather than a bundle
// or DLC, and it was not released on some other platform entirely. Anything
// else is flagged "closest" so that a human reviews it.
export function pickBestIgdbMatch(
  gameName: string,
  candidates: IgdbGame[],
  wantedPlatformIds: number[] = []
): ArtManifestEntry | undefined {
  const [best] = rankIgdbCandidates(
    gameName,
    candidates.filter((candidate) => candidate.cover),
    wantedPlatformIds
  )

  if (!best) {
    return undefined
  }

  const isConfident =
    best.isNameMatch && best.isPreferredType && best.platformScore > 0

  return {
    igdbId: best.candidate.id,
    igdbName: best.candidate.name,
    imageId: best.candidate.cover!.image_id,
    matchKind: isConfident ? 'exact' : 'closest',
  }
}
