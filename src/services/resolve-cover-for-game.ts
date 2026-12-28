import { pickBestIgdbMatch } from '../lib/igdb/pick-best-igdb-match'
import type { ArtManifestEntry } from '../types/covers/art-manifest-entry'
import type { Game } from '../types/wishlist/game'
import type { IgdbClient } from '../types/igdb/igdb-client'

export async function resolveCoverForGame(
  game: Game,
  overrideId: number | undefined,
  client: Pick<IgdbClient, 'searchByName' | 'findById'>,
  wantedPlatformIds: number[] = []
): Promise<ArtManifestEntry | undefined> {
  if (overrideId !== undefined) {
    const [chosen] = (await client.findById(overrideId))
      .filter(({ cover }) => cover)

    return chosen
      ? {
        igdbId: chosen.id,
        igdbName: chosen.name,
        imageId: chosen.cover!.image_id,
        matchKind: 'override',
      }
      : undefined
  }

  return pickBestIgdbMatch(
    game.name,
    await client.searchByName(game.name),
    wantedPlatformIds
  )
}
