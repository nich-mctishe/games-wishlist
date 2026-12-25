import { fetchJson } from '../io/fetch-json'
import {
  igdbTimeToBeatsResponseSchema,
} from '../schemas/igdb-time-to-beats-response-schema'
import type { IgdbSettings } from '../types/igdb/igdb-settings'
import type { IgdbTimeToBeat } from '../types/igdb/igdb-time-to-beat'

export async function queryIgdbTimeToBeats(
  settings: IgdbSettings,
  accessToken: string,
  query: string,
  fetchJsonImplementation: typeof fetchJson = fetchJson
): Promise<IgdbTimeToBeat[]> {
  const response = await fetchJsonImplementation(
    `${settings.apiUrl}/game_time_to_beats`,
    {
      method: 'POST',
      headers: {
        'Client-ID': settings.clientId,
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'text/plain',
      },
      body: query,
    }
  )

  return igdbTimeToBeatsResponseSchema.parse(response)
}
