import { fetchJson } from '../io/fetch-json'
import { buildIgdbIdQuery } from '../lib/build-igdb-id-query'
import { buildIgdbSearchQuery } from '../lib/build-igdb-search-query'
import type { IgdbClient } from '../types/igdb-client'
import type { IgdbSettings } from '../types/igdb-settings'
import { queryIgdbGames } from './query-igdb-games'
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
  }
}
