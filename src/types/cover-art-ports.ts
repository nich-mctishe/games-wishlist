import type { IgdbClient } from './igdb-client'

export type CoverArtPorts = {
  client: IgdbClient
  pause: () => Promise<void>
}
