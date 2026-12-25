import { attachCoverArt } from '../lib/attach-cover-art'
import { attachGameFacts } from '../lib/attach-game-facts'
import { IGDB_IMAGE_BASE_URL } from '../lib/igdb-image-base-url'
import { resolveProjectPaths } from '../lib/resolve-project-paths'
import type { Console } from '../types/console'
import type { GameWithArt } from '../types/game-with-art'
import { loadArtManifest } from './load-art-manifest'
import { loadGameFacts } from './load-game-facts'
import { loadWishlist } from './load-wishlist'

export type WishlistWithArt = {
  consoles: Console[]
  games: GameWithArt[]
}

export async function loadWishlistWithArt(
  environment: Record<string, string | undefined>,
  workingDirectory: string
): Promise<WishlistWithArt> {
  const paths = resolveProjectPaths(environment, workingDirectory)
  const [wishlist, manifest, facts] = await Promise.all([
    loadWishlist(paths.wishlistFile),
    loadArtManifest(paths.artManifestFile),
    loadGameFacts(paths.gameFactsFile),
  ])

  return {
    consoles: wishlist.consoles,
    games: attachGameFacts(
      attachCoverArt(wishlist.games, manifest, IGDB_IMAGE_BASE_URL),
      facts
    ),
  }
}
