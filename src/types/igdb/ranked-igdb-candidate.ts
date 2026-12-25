import type { IgdbGame } from './igdb-game'

export type RankedIgdbCandidate = {
  candidate: IgdbGame
  isPreferredType: boolean
  isNameMatch: boolean
  platformScore: number
  startsWithWantedName: boolean
  nameLength: number
  position: number
}
