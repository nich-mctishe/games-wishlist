import { parseIgdbOverrides } from './parse-igdb-overrides'

describe('Testing parseIgdbOverrides text:string', () => {
  describe('Given YAML mapping two slugs to IGDB ids', () => {
    describe('When it is parsed', () => {
      it('Then it should return the map', () => {
        expect(parseIgdbOverrides('civilisation-6: 1234\nstray: 99\n'))
          .toEqual({ 'civilisation-6': 1234, stray: 99 })
      })
    })
  })

  describe('Given a file that holds only comments', () => {
    describe('When it is parsed', () => {
      it('Then it should mean no overrides', () => {
        expect(parseIgdbOverrides('# nothing yet\n')).toEqual({})
      })
    })
  })

  describe.each([
    ['a non-numeric id', 'stray: abc'],
    ['a negative id', 'stray: -4'],
    ['an invalid slug', 'Not A Slug: 4'],
  ])('Given %s', (_description, text) => {
    describe('When it is parsed', () => {
      it('Then it should throw', () => {
        expect(() => parseIgdbOverrides(text)).toThrow()
      })
    })
  })
})
