export type ConsoleAvailabilityChange = {
  slug: string
  name: string
  // Consoles IGDB lists the game on that the wishlist does not.
  add: string[]
  // Consoles the wishlist lists that IGDB does not.
  remove: string[]
}
