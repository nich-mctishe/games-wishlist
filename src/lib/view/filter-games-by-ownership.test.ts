import { buildGame } from '../../testing/build-game'
import { filterGamesByOwnership } from './filter-games-by-ownership'

describe('Testing filterGamesByOwnership games:Game[] ownership:OwnershipFilter', () => {
  const games = [
    buildGame({ slug: 'owned', owned: true, ownedOn: ['ps5'] }),
    buildGame({ slug: 'wanted', owned: false }),
  ]

  describe('Given the "wishlist" filter', () => {
    describe('When the games are filtered', () => {
      it('Then only games not owned yet should stay', () => {
        expect(filterGamesByOwnership(games, 'wishlist').map(({ slug }) => slug))
          .toEqual(['wanted'])
      })
    })
  })

  describe('Given the "library" filter', () => {
    describe('When the games are filtered', () => {
      it('Then only owned games should stay', () => {
        expect(filterGamesByOwnership(games, 'library').map(({ slug }) => slug))
          .toEqual(['owned'])
      })
    })
  })

  describe('Given the "all" filter', () => {
    describe('When the games are filtered', () => {
      it('Then every game should stay', () => {
        expect(filterGamesByOwnership(games, 'all')).toEqual(games)
      })
    })
  })
})
