import type { IgdbSettings } from '../types/igdb-settings'

type Environment = Record<string, string | undefined>

const DEFAULT_REQUEST_DELAY_MILLISECONDS = 300

export function readIgdbSettings(environment: Environment): IgdbSettings {
  const missingNames = ['IGDB_CLIENT_ID', 'IGDB_CLIENT_SECRET']
    .filter((name) => !environment[name])

  if (missingNames.length > 0) {
    throw new Error(
      `Missing required environment variable(s): ${missingNames.join(', ')}`
    )
  }

  const delayText = environment.IGDB_REQUEST_DELAY_MILLISECONDS
  const requestDelayMilliseconds = delayText === undefined || delayText === ''
    ? DEFAULT_REQUEST_DELAY_MILLISECONDS
    : Number(delayText)

  if (!Number.isInteger(requestDelayMilliseconds) ||
    requestDelayMilliseconds < 0) {
    throw new Error(
      'IGDB_REQUEST_DELAY_MILLISECONDS must be a whole number of ' +
      'milliseconds, zero or more'
    )
  }

  return {
    clientId: environment.IGDB_CLIENT_ID as string,
    clientSecret: environment.IGDB_CLIENT_SECRET as string,
    tokenUrl: environment.IGDB_TOKEN_URL ||
      'https://id.twitch.tv/oauth2/token',
    apiUrl: environment.IGDB_API_URL || 'https://api.igdb.com/v4',
    imageBaseUrl: environment.IGDB_IMAGE_BASE_URL ||
      'https://images.igdb.com/igdb/image/upload',
    requestDelayMilliseconds,
  }
}
