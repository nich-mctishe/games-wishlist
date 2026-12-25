import { attachCoverArt } from '../lib/attach-cover-art'
import { resolveProjectPaths } from '../lib/resolve-project-paths'
import type { Console } from '../types/console'
import type { GameWithArt } from '../types/game-with-art'
import { loadArtManifest } from './load-art-manifest'
import { loadWishlist } from './load-wishlist'

export type WishlistWithArt = {
  consoles: Console[]
  games: GameWithArt[]
}

export async function loadWishlistWithArt(
  environment: Record<string, string | undefined>,
  workingDirectory: string,
  basePath: string
): Promise<WishlistWithArt> {
  const paths = resolveProjectPaths(environment, workingDirectory)
  const [wishlist, manifest] = await Promise.all([
    loadWishlist(paths.wishlistFile),
    loadArtManifest(paths.artManifestFile),
  ])

  return {
    consoles: wishlist.consoles,
    games: attachCoverArt(wishlist.games, manifest, basePath),
  }
}
