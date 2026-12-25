import type { ValidationIssue } from '../types/validation-issue'
import type { Wishlist } from '../types/wishlist'
import {
  findDuplicateSlugsInCollection,
} from './find-duplicate-slugs-in-collection'

export function findDuplicateSlugs(wishlist: Wishlist): ValidationIssue[] {
  return [
    ...findDuplicateSlugsInCollection('consoles', wishlist.consoles),
    ...findDuplicateSlugsInCollection('games', wishlist.games),
  ]
}
