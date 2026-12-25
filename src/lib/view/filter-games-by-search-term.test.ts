import { buildGame } from '../../testing/build-game'
import { filterGamesBySearchTerm } from './filter-games-by-search-term'

describe('Testing filterGamesBySearchTerm games:Game[] searchTerm:string', () => {
  const games = [
    buildGame({ name: 'The Legend of Zelda: Breath of the Wild' }),
    buildGame({ name: 'Pokémon: Scarlet and Violet' }),
    buildGame({ name: 'Skull & Bones' }),
  ]

  describe.each([
    ['zelda', ['The Legend of Zelda: Breath of the Wild']],
    ['ZELDA', ['The Legend of Zelda: Breath of the Wild']],
    ['pokemon', ['Pokémon: Scarlet and Violet']],
    ['skull and bones', ['Skull & Bones']],
    ['breath wild', []],
    ['nothing matches this', []],
  ])('Given the search "%s"', (searchTerm, expected) => {
    describe('When the games are filtered', () => {
      it('Then it should match ignoring case, accents and punctuation', () => {
        expect(filterGamesBySearchTerm(games, searchTerm)
          .map(({ name }) => name)).toEqual(expected)
      })
    })
  })

  describe.each(['', '   ', '!!'])('Given the blank search "%s"', (term) => {
    describe('When the games are filtered', () => {
      it('Then it should return every game', () => {
        expect(filterGamesBySearchTerm(games, term)).toEqual(games)
      })
    })
  })
})
