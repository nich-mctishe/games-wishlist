import type { GameFacts } from './game-facts'

export type GameFactsSyncResult = {
  facts: GameFacts
  // Games whose saved entry gained or changed something this run.
  updated: string[]
  // IGDB was asked and still has nothing to give for these.
  withoutSummary: string[]
  withoutGenres: string[]
  withoutTimeToBeat: string[]
  // No cover match yet, so there is no IGDB id to ask about.
  withoutIgdbMatch: string[]
  alreadyComplete: number
}
