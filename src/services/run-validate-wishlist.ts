import { formatValidationIssues } from '../lib/validation/format-validation-issues'
import { InvalidWishlistError } from '../lib/validation/invalid-wishlist-error'
import { resolveProjectPaths } from '../lib/project/resolve-project-paths'
import { loadArtManifest } from './load-art-manifest'
import { loadIgdbOverrides } from './load-igdb-overrides'
import { loadWishlist } from './load-wishlist'

// Returns the process exit code: 0 when every data file is valid, else 1.
export async function runValidateWishlist(
  environment: Record<string, string | undefined>,
  workingDirectory: string,
  log: (line: string) => void
): Promise<number> {
  const paths = resolveProjectPaths(environment, workingDirectory)

  try {
    const wishlist = await loadWishlist(paths.wishlistFile)

    await loadArtManifest(paths.artManifestFile)
    await loadIgdbOverrides(paths.igdbOverridesFile)
    log(
      `Wishlist is valid: ${wishlist.games.length} games across ` +
      `${wishlist.consoles.length} consoles`
    )

    return 0
  } catch (error) {
    if (error instanceof InvalidWishlistError) {
      log(`${error.message}:\n${formatValidationIssues(error.issues)}`)
    } else {
      log(`Could not validate the wishlist data: ${(error as Error).message}`)
    }

    return 1
  }
}
