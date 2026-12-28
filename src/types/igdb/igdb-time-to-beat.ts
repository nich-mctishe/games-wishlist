// One row of IGDB's game_time_to_beats, all durations in seconds.
export type IgdbTimeToBeat = {
  game_id: number
  hastily?: number
  normally?: number
  completely?: number
  count?: number
}
