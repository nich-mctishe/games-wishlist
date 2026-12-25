import { fetchJson } from '../io/fetch-json'
import { igdbGamesResponseSchema } from '../schemas/igdb-games-response-schema'
import type { IgdbGame } from '../types/igdb/igdb-game'
import type { IgdbSettings } from '../types/igdb/igdb-settings'

export async function queryIgdbGames(
  settings: IgdbSettings,
  accessToken: string,
  query: string,
  fetchJsonImplementation: typeof fetchJson = fetchJson
): Promise<IgdbGame[]> {
  const response = await fetchJsonImplementation(`${settings.apiUrl}/games`, {
    method: 'POST',
    headers: {
      'Client-ID': settings.clientId,
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'text/plain',
    },
    body: query,
  })

  return igdbGamesResponseSchema.parse(response)
}
