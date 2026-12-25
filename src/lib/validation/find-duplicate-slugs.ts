import type { ValidationIssue } from '../../types/validation/validation-issue'
import type { Wishlist } from '../../types/wishlist/wishlist'
import {
  findDuplicateSlugsInCollection,
} from './find-duplicate-slugs-in-collection'

export function findDuplicateSlugs(wishlist: Wishlist): ValidationIssue[] {
  return [
    ...findDuplicateSlugsInCollection('consoles', wishlist.consoles),
    ...findDuplicateSlugsInCollection('games', wishlist.games),
  ]
}
