import { convertRomanNumeralToDigits } from './convert-roman-numeral-to-digits'

describe('Testing convertRomanNumeralToDigits word:string', () => {
  describe.each([
    ['i', '1'],
    ['vii', '7'],
    ['xvi', '16'],
    ['xx', '20'],
    ['rebirth', 'rebirth'],
    ['xxi', 'xxi'],
    ['', ''],
  ])('Given the word "%s"', (word, expected) => {
    describe('When it is converted', () => {
      it(`Then it should be "${expected}"`, () => {
        expect(convertRomanNumeralToDigits(word)).toBe(expected)
      })
    })
  })
})
