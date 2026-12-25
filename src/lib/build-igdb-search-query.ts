import { escapeIgdbString } from './escape-igdb-string'

export function buildIgdbSearchQuery(name: string): string {
  return `search "${escapeIgdbString(name)}"; ` +
    'fields name,cover.image_id; where cover != null; limit 10;'
}
