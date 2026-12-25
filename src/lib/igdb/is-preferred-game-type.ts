// Release types that are a playable game in their own right. Bundles, DLC,
// mods, updates and packs are never what a wishlist entry means.
const PREFERRED_TYPES = new Set([
  'Main Game',
  'Remake',
  'Remaster',
  'Expanded Game',
  'Port',
  'Standalone Expansion',
])

// An unknown type is not held against a candidate.
export function isPreferredGameType(type: string | undefined): boolean {
  return type === undefined || PREFERRED_TYPES.has(type)
}
