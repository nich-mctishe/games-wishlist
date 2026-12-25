import type { IgdbClient } from './igdb-client'

export type CoverArtPorts = {
  client: IgdbClient
  downloadImage: (url: string) => Promise<Uint8Array>
  saveImage: (fileName: string, content: Uint8Array) => Promise<void>
  pause: () => Promise<void>
}
