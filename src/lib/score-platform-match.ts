// 0: the game exists, but on none of the wanted platforms. 1: nothing to
// compare (IGDB lists no platforms, as for unreleased games, or none are
// wanted). 2 or more: released on that many wanted platforms, plus one, so a
// release covering more of them (the full game) outranks one covering fewer
// (a mobile port).
export function scorePlatformMatch(
  candidatePlatforms: number[] | undefined,
  wantedPlatformIds: number[]
): number {
  if (
    wantedPlatformIds.length === 0 ||
    candidatePlatforms === undefined ||
    candidatePlatforms.length === 0
  ) {
    return 1
  }

  const overlap = wantedPlatformIds
    .filter((id) => candidatePlatforms.includes(id))
    .length

  return overlap === 0 ? 0 : overlap + 1
}
