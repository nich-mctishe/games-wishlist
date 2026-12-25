import type { IgdbSettings } from '../types/igdb/igdb-settings'

export function buildIgdbSettings(
  overrides: Partial<IgdbSettings> = {}
): IgdbSettings {
  return {
    clientId: 'client-id',
    clientSecret: 'client-secret',
    tokenUrl: 'https://auth.test/token',
    apiUrl: 'https://api.test/v4',
    requestDelayMilliseconds: 0,
    ...overrides,
  }
}
