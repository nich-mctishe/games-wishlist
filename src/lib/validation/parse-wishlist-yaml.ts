import { parse } from 'yaml'
import type { Wishlist } from '../../types/wishlist/wishlist'
import { InvalidWishlistError } from './invalid-wishlist-error'
import { parseWishlist } from './parse-wishlist'

export function parseWishlistYaml(text: string): Wishlist {
  let document: unknown

  try {
    document = parse(text)
  } catch (error) {
    throw new InvalidWishlistError([{
      code: 'syntax',
      path: '',
      message: `not valid YAML: ${(error as Error).message}`,
    }])
  }

  return parseWishlist(document)
}
