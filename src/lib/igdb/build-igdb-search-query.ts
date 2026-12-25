import { escapeIgdbString } from './escape-igdb-string'
import { stripDiacritics } from '../text/strip-diacritics'

// IGDB's search misses titles typed with accents ("Yōtei" finds nothing,
// "Yotei" finds the game), so accents are removed from the search text only.
export function buildIgdbSearchQuery(name: string): string {
  return `search "${escapeIgdbString(stripDiacritics(name))}"; ` +
    'fields name,cover.image_id,game_type.type,first_release_date,platforms; ' +
    'where cover != null; limit 20;'
}
