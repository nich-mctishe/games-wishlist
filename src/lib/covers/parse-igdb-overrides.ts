import { parse } from 'yaml'
import { igdbOverridesSchema } from '../../schemas/igdb-overrides-schema'
import type { IgdbOverrides } from '../../types/igdb/igdb-overrides'

// An empty file parses to null, which simply means "no overrides".
export function parseIgdbOverrides(text: string): IgdbOverrides {
  return igdbOverridesSchema.parse(parse(text) ?? {})
}
