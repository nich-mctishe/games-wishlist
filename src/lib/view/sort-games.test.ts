import { buildGame } from '../../testing/build-game'
import { sortGames } from './sort-games'

describe('Testing sortGames games:Game[] sortBy:SortKey', () => {
  const games = [
    buildGame({ name: 'Zelda', slug: 'zelda', owned: false, played: true }),
    buildGame({ name: 'civ 10', slug: 'civ-10', owned: true, played: false }),
    buildGame({ name: 'Civ 2', slug: 'civ-2', owned: false, played: false }),
    buildGame({ name: 'Alien', slug: 'alien', owned: true, played: true }),
  ]
  const slugsSortedBy = (sortBy: 'name' | 'owned' | 'played') =>
    sortGames(games, sortBy).map(({ slug }) => slug)

  describe('Given sort by name', () => {
    describe('When the games are sorted', () => {
      it('Then it should be alphabetical, case-blind, with numbers in order', () => {
        expect(slugsSortedBy('name'))
          .toEqual(['alien', 'civ-2', 'civ-10', 'zelda'])
      })
    })
  })

  describe('Given sort by owned', () => {
    describe('When the games are sorted', () => {
      it('Then owned games should come first, each group by name', () => {
        expect(slugsSortedBy('owned'))
          .toEqual(['alien', 'civ-10', 'civ-2', 'zelda'])
      })
    })
  })

  describe('Given sort by played', () => {
    describe('When the games are sorted', () => {
      it('Then played games should come first, each group by name', () => {
        expect(slugsSortedBy('played'))
          .toEqual(['alien', 'zelda', 'civ-2', 'civ-10'])
      })
    })
  })

  describe('Given any sort', () => {
    describe('When the games are sorted', () => {
      it('Then the original array should not be reordered', () => {
        sortGames(games, 'name')

        expect(games[0].slug).toBe('zelda')
      })
    })
  })
})
