import { fetchJson } from '../io/fetch-json'
import { buildIgdbIdQuery } from '../lib/igdb/build-igdb-id-query'
import { buildIgdbIdsQuery } from '../lib/igdb/build-igdb-ids-query'
import { buildIgdbSearchQuery } from '../lib/igdb/build-igdb-search-query'
import { buildIgdbTimeToBeatsQuery } from '../lib/igdb/build-igdb-time-to-beats-query'
import type { IgdbClient } from '../types/igdb/igdb-client'
import type { IgdbSettings } from '../types/igdb/igdb-settings'
import { queryIgdbGames } from './query-igdb-games'
import { queryIgdbTimeToBeats } from './query-igdb-time-to-beats'
import { requestTwitchToken } from './request-twitch-token'

export function createIgdbClient(
  settings: IgdbSettings,
  fetchJsonImplementation: typeof fetchJson = fetchJson
): IgdbClient {
  let accessToken: Promise<string> | undefined

  // One token serves the whole run; it is requested lazily and only once.
  const authenticate = async (): Promise<string> => {
    accessToken ??= requestTwitchToken(settings, fetchJsonImplementation)

    return accessToken
  }

  const run = async (query: string) =>
    queryIgdbGames(
      settings,
      await authenticate(),
      query,
      fetchJsonImplementation
    )

  return {
    authenticate: async () => {
      await authenticate()
    },
    searchByName: (name) => run(buildIgdbSearchQuery(name)),
    findById: (id) => run(buildIgdbIdQuery(id)),
    findByIds: (ids) => run(buildIgdbIdsQuery(ids)),
    findTimesToBeat: async (ids) =>
      queryIgdbTimeToBeats(
        settings,
        await authenticate(),
        buildIgdbTimeToBeatsQuery(ids),
        fetchJsonImplementation
      ),
  }
}
