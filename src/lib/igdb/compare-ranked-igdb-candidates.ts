import type { RankedIgdbCandidate } from '../../types/igdb/ranked-igdb-candidate'

// Best first. A playable release type matters most, then the title, then the
// platform. After that a title that starts with the wanted one beats an
// unrelated one, a shorter title beats a longer one (the base game before
// its "Ultimate Edition"), and IGDB's own order breaks any remaining tie.
export function compareRankedIgdbCandidates(
  first: RankedIgdbCandidate,
  second: RankedIgdbCandidate
): number {
  return (
    Number(second.isPreferredType) - Number(first.isPreferredType) ||
    Number(second.isNameMatch) - Number(first.isNameMatch) ||
    second.platformScore - first.platformScore ||
    Number(second.startsWithWantedName) - Number(first.startsWithWantedName) ||
    first.nameLength - second.nameLength ||
    first.position - second.position
  )
}
