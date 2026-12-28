import { convertRomanNumeralToDigits } from './convert-roman-numeral-to-digits'
import { stripDiacritics } from './strip-diacritics'

// Reduces a title to a comparable form. Roman numerals become digits, so
// "Final Fantasy VII" and "Final Fantasy 7" are the same game.
export function normalizeGameName(name: string): string {
  return stripDiacritics(name)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .map(convertRomanNumeralToDigits)
    .join(' ')
}
