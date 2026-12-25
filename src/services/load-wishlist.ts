import { readTextFile } from '../io/read-text-file'
import { InvalidWishlistError } from '../lib/invalid-wishlist-error'
import { parseWishlistYaml } from '../lib/parse-wishlist-yaml'
import { validateWishlist } from '../lib/validate-wishlist'
import type { TextFileReader } from '../types/file-readers'
import type { Wishlist } from '../types/wishlist'

export async function loadWishlist(
  wishlistFile: string,
  readFile: TextFileReader = readTextFile
): Promise<Wishlist> {
  const wishlist = parseWishlistYaml(await readFile(wishlistFile))
  const issues = validateWishlist(wishlist)

  if (issues.length > 0) {
    throw new InvalidWishlistError(issues)
  }

  return wishlist
}
