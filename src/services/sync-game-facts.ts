import { isDeepStrictEqual } from 'node:util'
import { convertTimeToBeat } from '../lib/facts/convert-time-to-beat'
import { findGamesNeedingFacts } from '../lib/facts/find-games-needing-facts'
import { splitIntoChunks } from '../lib/text/split-into-chunks'
import type { ArtManifest } from '../types/covers/art-manifest'
import type { Game } from '../types/wishlist/game'
import type { GameFacts } from '../types/facts/game-facts'
import type { GameFactsSyncResult } from '../types/facts/game-facts-sync-result'
import type { IgdbClient } from '../types/igdb/igdb-client'
import type { TimeToBeat } from '../types/facts/time-to-beat'

export type SyncGameFactsInput = {
  games: Game[]
  manifest: ArtManifest
  facts: GameFacts
}

const IDS_PER_REQUEST = 100

// Asks IGDB only about games that are missing something, and keeps whatever
// was already saved for them. Entries of games that have left the wishlist
// are dropped.
export async function syncGameFacts(
  { games, manifest, facts }: SyncGameFactsInput,
  client: IgdbClient
): Promise<GameFactsSyncResult> {
  const tasks = findGamesNeedingFacts(games, manifest, facts)
  const summaryByIgdbId = new Map<number, string>()
  const genresByIgdbId = new Map<number, string[]>()
  const timeToBeatByIgdbId = new Map<number, TimeToBeat>()

  for (const ids of splitIntoChunks(
    tasks.map(({ igdbId }) => igdbId),
    IDS_PER_REQUEST
  )) {
    for (const { id, summary, genres } of await client.findByIds(ids)) {
      if (summary) {
        summaryByIgdbId.set(id, summary)
      }

      if (genres && genres.length > 0) {
        genresByIgdbId.set(id, genres.map(({ name }) => name))
      }
    }

    for (const row of await client.findTimesToBeat(ids)) {
      const timeToBeat = convertTimeToBeat(row)

      if (timeToBeat) {
        timeToBeatByIgdbId.set(row.game_id, timeToBeat)
      }
    }
  }

  const wishlistSlugs = new Set(games.map(({ slug }) => slug))
  const taskSlugs = new Set(tasks.map(({ slug }) => slug))
  const kept = Object.fromEntries(
    Object.entries(facts).filter(
      ([slug]) => wishlistSlugs.has(slug) && !taskSlugs.has(slug)
    )
  )
  const merged = tasks.flatMap(({ slug, igdbId }) => {
    const earlier = facts[slug] as GameFacts[string] | undefined
    const saved = earlier?.igdbId === igdbId ? earlier : undefined
    const summary = summaryByIgdbId.get(igdbId) ?? saved?.summary
    const genres = genresByIgdbId.get(igdbId) ?? saved?.genres
    const timeToBeat = timeToBeatByIgdbId.get(igdbId) ?? saved?.timeToBeat

    return summary || genres || timeToBeat
      ? [[slug, {
        igdbId,
        ...(summary && { summary }),
        ...(genres && { genres }),
        ...(timeToBeat && { timeToBeat }),
      }] as const]
      : []
  })
  const mergedBySlug = new Map(merged)

  return {
    facts: { ...kept, ...Object.fromEntries(merged) },
    updated: merged
      .filter(([slug, entry]) => !isDeepStrictEqual(entry, facts[slug]))
      .map(([slug]) => slug),
    withoutSummary: tasks
      .filter(({ slug }) => !mergedBySlug.get(slug)?.summary)
      .map(({ slug }) => slug),
    withoutGenres: tasks
      .filter(({ slug }) => !mergedBySlug.get(slug)?.genres)
      .map(({ slug }) => slug),
    withoutTimeToBeat: tasks
      .filter(({ slug }) => !mergedBySlug.get(slug)?.timeToBeat)
      .map(({ slug }) => slug),
    withoutIgdbMatch: games
      .filter(({ slug }) => !(slug in manifest))
      .map(({ slug }) => slug),
    alreadyComplete: Object.keys(kept).length,
  }
}
