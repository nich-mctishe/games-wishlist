import { stripDiacritics } from './strip-diacritics'

describe('Testing stripDiacritics text:string', () => {
  describe.each([
    ['Ghost of Yōtei', 'Ghost of Yotei'],
    ['Pokémon', 'Pokemon'],
    ['Plain text', 'Plain text'],
  ])('Given "%s"', (text, expected) => {
    describe('When the accents are stripped', () => {
      it(`Then it should be "${expected}"`, () => {
        expect(stripDiacritics(text)).toBe(expected)
      })
    })
  })
})
