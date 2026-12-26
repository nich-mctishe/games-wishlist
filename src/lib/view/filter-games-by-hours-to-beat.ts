import type { GameWithArt } from '../../types/wishlist/game-with-art'
import type { HoursToBeatFilter } from '../../types/view/view-options'
import { pickHeadlineHours } from '../facts/pick-headline-hours'
import { HOURS_TO_BEAT_BANDS } from './hours-to-beat-bands'

// Uses the same hours the card shows. A game IGDB has no time for cannot be
// placed in a band, so choosing a band hides it.
export function filterGamesByHoursToBeat<GameType extends GameWithArt>(
  games: GameType[],
  hoursToBeat: HoursToBeatFilter
): GameType[] {
  if (hoursToBeat === 'any') {
    return games
  }

  const { minimumHours, maximumHours } = HOURS_TO_BEAT_BANDS[hoursToBeat]

  return games.filter((game) => {
    const hours = pickHeadlineHours(game.timeToBeat)

    return hours !== undefined &&
      hours >= minimumHours &&
      hours < maximumHours
  })
}
