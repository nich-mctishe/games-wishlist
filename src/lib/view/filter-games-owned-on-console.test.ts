import { buildGame } from '../../testing/build-game'
import { filterGamesOwnedOnConsole } from './filter-games-owned-on-console'

describe('Testing filterGamesOwnedOnConsole games:Game[] consoleSlug:string', () => {
  const ownedOnPlayStationFour = buildGame({
    slug: 'owned-on-ps4',
    consoles: ['ps4', 'ps5'],
    owned: true,
    ownedOn: ['ps4'],
  })
  const wishlistOnPlayStationFive = buildGame({
    slug: 'wanted-on-ps5',
    consoles: ['ps5'],
  })
  const ownedWithoutAConsole = buildGame({
    slug: 'owned-nowhere-known',
    consoles: ['ps5'],
    owned: true,
  })
  const games = [
    ownedOnPlayStationFour,
    wishlistOnPlayStationFive,
    ownedWithoutAConsole,
  ]

  describe('Given the ps4', () => {
    describe('When the games are filtered', () => {
      it('Then only games owned on the ps4 should remain', () => {
        expect(filterGamesOwnedOnConsole(games, 'ps4'))
          .toEqual([ownedOnPlayStationFour])
      })
    })
  })

  describe('Given the ps5, where an owned game is only available', () => {
    describe('When the games are filtered', () => {
      it('Then a game owned on another console should not appear', () => {
        expect(filterGamesOwnedOnConsole(games, 'ps5')).toEqual([])
      })
    })
  })

  describe('Given all consoles', () => {
    describe('When the games are filtered', () => {
      it('Then every game should remain', () => {
        expect(filterGamesOwnedOnConsole(games, 'all')).toEqual(games)
      })
    })
  })
})
