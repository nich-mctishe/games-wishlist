import type { IgdbGame } from './igdb-game'
import type { IgdbTimeToBeat } from './igdb-time-to-beat'

export type IgdbClient = {
  authenticate: () => Promise<void>
  searchByName: (name: string) => Promise<IgdbGame[]>
  findById: (id: number) => Promise<IgdbGame[]>
  findByIds: (ids: number[]) => Promise<IgdbGame[]>
  findTimesToBeat: (ids: number[]) => Promise<IgdbTimeToBeat[]>
}
