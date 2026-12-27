import type { IgdbClient } from '../igdb/igdb-client'

export type CoverArtPorts = {
  client: IgdbClient
  pause: () => Promise<void>
}
