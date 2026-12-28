import { buildGame } from '../../testing/build-game'
import { filterGamesByConsole } from './filter-games-by-console'

describe('Testing filterGamesByConsole games:Game[] consoleSlug:string', () => {
  const games = [
    buildGame({ slug: 'a', consoles: ['ps5', 'mac'] }),
    buildGame({ slug: 'b', consoles: ['mac'] }),
    buildGame({ slug: 'c', consoles: ['switch'] }),
  ]

  describe('Given the console "mac"', () => {
    describe('When the games are filtered', () => {
      it('Then it should keep every game that supports it', () => {
        expect(filterGamesByConsole(games, 'mac').map(({ slug }) => slug))
          .toEqual(['a', 'b'])
      })
    })
  })

  describe('Given "all"', () => {
    describe('When the games are filtered', () => {
      it('Then it should return every game', () => {
        expect(filterGamesByConsole(games, 'all')).toEqual(games)
      })
    })
  })

  describe('Given a console no game supports', () => {
    describe('When the games are filtered', () => {
      it('Then it should return nothing', () => {
        expect(filterGamesByConsole(games, 'xbox')).toEqual([])
      })
    })
  })
})
