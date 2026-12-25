import { normalizeGameName } from './normalize-game-name'

describe('Testing normalizeGameName name:string', () => {
  describe.each([
    ['Pokémon: Scarlet and Violet', 'pokemon scarlet and violet'],
    ['Skull & Bones', 'skull and bones'],
    ['  The   Last of Us Part II ', 'the last of us part ii'],
    ['Horizon: Forbidden West', 'horizon forbidden west'],
    ['STRAY', 'stray'],
    ['', ''],
  ])('Given the name "%s"', (name, expected) => {
    describe('When it is normalized', () => {
      it(`Then it should be "${expected}"`, () => {
        expect(normalizeGameName(name)).toBe(expected)
      })
    })
  })
})
