export type IgdbGame = {
  id: number
  name: string
  summary?: string
  genres?: { name: string }[]
  cover?: {
    image_id: string
  }
  game_type?: {
    type: string
  }
  first_release_date?: number
  platforms?: number[]
  // Other releases of the same game, such as a mobile port.
  ports?: { platforms?: number[] }[]
  remasters?: { platforms?: number[] }[]
}
