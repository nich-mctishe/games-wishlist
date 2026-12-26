import { buildGame } from '../../testing/build-game'
import { selectGames } from './select-games'

describe('Testing selectGames games:Game[] options:ViewOptions', () => {
  const games = [
    buildGame({ name: 'Zelda One', slug: 'zelda-one', consoles: ['switch'] }),
    buildGame({
      name: 'Zelda Two',
      slug: 'zelda-two',
      consoles: ['switch', 'mac'],
      owned: true,
      ownedOn: ['mac'],
    }),
    buildGame({ name: 'Alien', slug: 'alien', consoles: ['mac'] }),
  ]

  describe('Given the switch, searching "zelda", the wishlist only, sorted by name', () => {
    describe('When the games are selected', () => {
      it('Then every filter and the sort should apply together', () => {
        expect(selectGames(games, {
          console: 'switch',
          searchTerm: 'zelda',
          ownership: 'wishlist',
          hoursToBeat: 'any',
          game: '',
          sortBy: 'name',
        }).map(({ slug }) => slug)).toEqual(['zelda-one'])
      })
    })
  })

  describe('Given all consoles with the "under-10" hours band', () => {
    describe('When the games are selected', () => {
      it('Then it should keep only games with a time in that band', () => {
        expect(selectGames([
          { ...buildGame({ slug: 'short' }), timeToBeat: { normalPaceHours: 4 } },
          { ...buildGame({ slug: 'long' }), timeToBeat: { normalPaceHours: 80 } },
          buildGame({ slug: 'unknown' }),
        ], {
          console: 'all',
          searchTerm: '',
          ownership: 'all',
          hoursToBeat: 'under-10',
          game: '',
          sortBy: 'name',
        }).map(({ slug }) => slug)).toEqual(['short'])
      })
    })
  })

  describe('Given all consoles showing only the library', () => {
    describe('When the games are selected', () => {
      it('Then only owned games should be returned', () => {
        expect(selectGames(games, {
          console: 'all',
          searchTerm: '',
          ownership: 'library',
          hoursToBeat: 'any',
          game: '',
          sortBy: 'name',
        }).map(({ slug }) => slug)).toEqual(['zelda-two'])
      })
    })
  })

  describe('Given all consoles with nothing filtered, sorted by name', () => {
    describe('When the games are selected', () => {
      it('Then it should return all games in order', () => {
        expect(selectGames(games, {
          console: 'all',
          searchTerm: '',
          ownership: 'all',
          hoursToBeat: 'any',
          game: '',
          sortBy: 'name',
        }).map(({ slug }) => slug)).toEqual(['alien', 'zelda-one', 'zelda-two'])
      })
    })
  })

  describe('Given the mac library, where one game is owned on the mac and another only available there', () => {
    describe('When the games are selected', () => {
      it('Then only the game owned on the mac should show', () => {
        expect(selectGames([
          ...games,
          buildGame({
            name: 'Zelda Three',
            slug: 'zelda-three',
            consoles: ['switch', 'mac'],
            owned: true,
            ownedOn: ['switch'],
          }),
        ], {
          console: 'mac',
          searchTerm: '',
          ownership: 'library',
          hoursToBeat: 'any',
          game: '',
          sortBy: 'name',
        }).map(({ slug }) => slug)).toEqual(['zelda-two'])
      })
    })
  })
})
