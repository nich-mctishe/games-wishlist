import { buildGame } from '../testing/build-game'
import { filterOutOwnedGames } from './filter-out-owned-games'

describe('Testing filterOutOwnedGames games:Game[] hideOwned:boolean', () => {
  const games = [
    buildGame({ slug: 'owned', owned: true, ownedOn: ['ps5'] }),
    buildGame({ slug: 'wanted', owned: false }),
  ]

  describe('Given hideOwned is true', () => {
    describe('When the games are filtered', () => {
      it('Then owned games should be removed', () => {
        expect(filterOutOwnedGames(games, true).map(({ slug }) => slug))
          .toEqual(['wanted'])
      })
    })
  })

  describe('Given hideOwned is false', () => {
    describe('When the games are filtered', () => {
      it('Then every game should stay', () => {
        expect(filterOutOwnedGames(games, false)).toEqual(games)
      })
    })
  })
})
