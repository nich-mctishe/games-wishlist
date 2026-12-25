import { InvalidWishlistError } from './invalid-wishlist-error'
import { parseWishlistYaml } from './parse-wishlist-yaml'

describe('Testing parseWishlistYaml text:string', () => {
  describe('Given valid YAML for one console and one game', () => {
    const text = [
      'consoles:',
      '  - name: Mac',
      '    slug: mac',
      '    owned: true',
      'games:',
      '  - name: "Alien: Isolation"',
      '    slug: alien-isolation',
      '    consoles: [mac]',
      '    owned: false',
      '    played: false',
    ].join('\n')

    describe('When it is parsed', () => {
      it('Then it should return the typed wishlist', () => {
        expect(parseWishlistYaml(text).games[0].name)
          .toBe('Alien: Isolation')
      })
    })
  })

  describe('Given text that is not YAML at all', () => {
    describe('When it is parsed', () => {
      it('Then it should throw an InvalidWishlistError with a syntax issue', () => {
        try {
          parseWishlistYaml('consoles: [unclosed')
          expect.unreachable('should have thrown')
        } catch (error) {
          expect(error).toBeInstanceOf(InvalidWishlistError)
          expect((error as InvalidWishlistError).issues[0].code)
            .toBe('syntax')
        }
      })
    })
  })

  describe('Given valid YAML with the wrong shape', () => {
    describe('When it is parsed', () => {
      it('Then it should throw an InvalidWishlistError with schema issues', () => {
        expect(() => parseWishlistYaml('games: 3'))
          .toThrow(InvalidWishlistError)
      })
    })
  })
})
