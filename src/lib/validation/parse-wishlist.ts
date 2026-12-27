import type { Wishlist } from '../../types/wishlist/wishlist'
import { wishlistSchema } from '../../schemas/wishlist-schema'
import { convertSchemaIssues } from './convert-schema-issues'
import { InvalidWishlistError } from './invalid-wishlist-error'

export function parseWishlist(value: unknown): Wishlist {
  const result = wishlistSchema.safeParse(value)

  if (!result.success) {
    throw new InvalidWishlistError(convertSchemaIssues(result.error.issues))
  }

  return result.data
}
