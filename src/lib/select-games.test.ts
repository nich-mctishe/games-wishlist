import { buildGame } from '../testing/build-game'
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

  describe('Given the switch, searching "zelda", hiding owned, sorted by name', () => {
    describe('When the games are selected', () => {
      it('Then every filter and the sort should apply together', () => {
        expect(selectGames(games, {
          console: 'switch',
          searchTerm: 'zelda',
          hideOwned: true,
          sortBy: 'name',
        }).map(({ slug }) => slug)).toEqual(['zelda-one'])
      })
    })
  })

  describe('Given all consoles with nothing filtered, sorted by name', () => {
    describe('When the games are selected', () => {
      it('Then it should return all games in order', () => {
        expect(selectGames(games, {
          console: 'all',
          searchTerm: '',
          hideOwned: false,
          sortBy: 'name',
        }).map(({ slug }) => slug)).toEqual(['alien', 'zelda-one', 'zelda-two'])
      })
    })
  })
})
