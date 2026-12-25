import type { ValidationIssue } from '../types/validation-issue'
import type { Wishlist } from '../types/wishlist'
import { findDuplicateSlugs } from './find-duplicate-slugs'
import {
  findOwnedGamesWithoutOwnedOn,
} from './find-owned-games-without-owned-on'
import { findOwnedOnUnownedConsoles } from './find-owned-on-unowned-consoles'
import {
  findOwnedOnUnsupportedConsoles,
} from './find-owned-on-unsupported-consoles'
import { findOwnedOnWithoutOwned } from './find-owned-on-without-owned'
import {
  findRepeatedConsoleReferences,
} from './find-repeated-console-references'
import {
  findUnknownConsoleReferences,
} from './find-unknown-console-references'

export function validateWishlist(wishlist: Wishlist): ValidationIssue[] {
  return [
    ...findDuplicateSlugs(wishlist),
    ...findUnknownConsoleReferences(wishlist),
    ...findRepeatedConsoleReferences(wishlist),
    ...findOwnedGamesWithoutOwnedOn(wishlist),
    ...findOwnedOnWithoutOwned(wishlist),
    ...findOwnedOnUnsupportedConsoles(wishlist),
    ...findOwnedOnUnownedConsoles(wishlist),
  ]
}
