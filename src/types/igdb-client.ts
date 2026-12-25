import type { IgdbGame } from './igdb-game'

export type IgdbClient = {
  authenticate: () => Promise<void>
  searchByName: (name: string) => Promise<IgdbGame[]>
  findById: (id: number) => Promise<IgdbGame[]>
}
