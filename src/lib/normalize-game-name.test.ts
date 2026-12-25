import { normalizeGameName } from './normalize-game-name'

describe('Testing normalizeGameName name:string', () => {
  describe.each([
    ['Pokémon: Scarlet and Violet', 'pokemon scarlet and violet'],
    ['Skull & Bones', 'skull and bones'],
    ['  The   Last of Us Part II ', 'the last of us part 2'],
    ['Horizon: Forbidden West', 'horizon forbidden west'],
    ['Ghost of Yōtei', 'ghost of yotei'],
    ['STRAY', 'stray'],
    ['', ''],
  ])('Given the name "%s"', (name, expected) => {
    describe('When it is normalized', () => {
      it(`Then it should be "${expected}"`, () => {
        expect(normalizeGameName(name)).toBe(expected)
      })
    })
  })

  describe('Given the same game written with roman and arabic numerals', () => {
    describe('When both are normalized', () => {
      it('Then they should be equal', () => {
        expect(normalizeGameName('Final Fantasy VII Rebirth'))
          .toBe(normalizeGameName('Final Fantasy 7 Rebirth'))
      })
    })
  })
})
