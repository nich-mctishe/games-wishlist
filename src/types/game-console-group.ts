export type GameConsolePill = {
  slug: string
  label: string
  // Whether the player owns the console itself, which colours the pill.
  consoleOwned: boolean
}

export type GameConsoleGroup = {
  heading: 'Owned on' | 'Available on'
  consoles: GameConsolePill[]
}
