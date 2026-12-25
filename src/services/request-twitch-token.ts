import { fetchJson } from '../io/fetch-json'
import { twitchTokenResponseSchema } from
  '../schemas/twitch-token-response-schema'
import type { IgdbSettings } from '../types/igdb/igdb-settings'

export async function requestTwitchToken(
  settings: IgdbSettings,
  fetchJsonImplementation: typeof fetchJson = fetchJson
): Promise<string> {
  // Credentials travel in the request body, never in the URL, so they cannot
  // leak through logs or error messages.
  const response = await fetchJsonImplementation(settings.tokenUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: settings.clientId,
      client_secret: settings.clientSecret,
      grant_type: 'client_credentials',
    }).toString(),
  })

  return twitchTokenResponseSchema.parse(response).access_token
}
