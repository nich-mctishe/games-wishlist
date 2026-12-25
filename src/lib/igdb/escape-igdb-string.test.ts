import { escapeIgdbString } from './escape-igdb-string'

describe('Testing escapeIgdbString value:string', () => {
  describe('Given a value with a double quote and a backslash', () => {
    describe('When it is escaped', () => {
      it('Then both should be backslash-escaped', () => {
        expect(escapeIgdbString('say "hi" \\ bye'))
          .toBe('say \\"hi\\" \\\\ bye')
      })
    })
  })

  describe('Given a plain value', () => {
    describe('When it is escaped', () => {
      it('Then it should be unchanged', () => {
        expect(escapeIgdbString('Stray')).toBe('Stray')
      })
    })
  })
})
