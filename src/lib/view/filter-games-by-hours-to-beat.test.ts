import { buildGame } from '../../testing/build-game'
import type { HoursToBeatFilter } from '../../types/view/view-options'
import type { TimeToBeat } from '../../types/facts/time-to-beat'
import { filterGamesByHoursToBeat } from './filter-games-by-hours-to-beat'

const gameWith = (slug: string, timeToBeat?: TimeToBeat) => ({
  ...buildGame({ slug }),
  timeToBeat,
})

describe('Testing filterGamesByHoursToBeat games:GameWithArt[] hoursToBeat:HoursToBeatFilter', () => {
  const games = [
    gameWith('nine', { normalPaceHours: 9 }),
    gameWith('ten', { normalPaceHours: 10 }),
    gameWith('twenty-four', { normalPaceHours: 24 }),
    gameWith('twenty-five', { normalPaceHours: 25 }),
    gameWith('forty-nine', { normalPaceHours: 49 }),
    gameWith('fifty', { normalPaceHours: 50 }),
    // The card shows the quick run when there is no normal pace.
    gameWith('only-quick-run', { quickRunHours: 5 }),
    gameWith('no-time'),
  ]
  const slugsFor = (hoursToBeat: HoursToBeatFilter) =>
    filterGamesByHoursToBeat(games, hoursToBeat).map(({ slug }) => slug)

  describe('Given "any"', () => {
    describe('When the games are filtered', () => {
      it('Then every game should stay, including one with no time', () => {
        expect(slugsFor('any')).toEqual(games.map(({ slug }) => slug))
      })
    })
  })

  describe('Given "under-10"', () => {
    describe('When the games are filtered', () => {
      it('Then it should keep games below 10 hours and not 10 itself', () => {
        expect(slugsFor('under-10')).toEqual(['nine', 'only-quick-run'])
      })
    })
  })

  describe('Given "10-to-25"', () => {
    describe('When the games are filtered', () => {
      it('Then it should include 10 and exclude 25', () => {
        expect(slugsFor('10-to-25')).toEqual(['ten', 'twenty-four'])
      })
    })
  })

  describe('Given "25-to-50"', () => {
    describe('When the games are filtered', () => {
      it('Then it should include 25 and exclude 50', () => {
        expect(slugsFor('25-to-50')).toEqual(['twenty-five', 'forty-nine'])
      })
    })
  })

  describe('Given "50-or-more"', () => {
    describe('When the games are filtered', () => {
      it('Then it should include 50 and hide the game with no time', () => {
        expect(slugsFor('50-or-more')).toEqual(['fifty'])
      })
    })
  })
})
