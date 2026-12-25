const ROMAN_NUMERALS = new Map([
  ['i', '1'], ['ii', '2'], ['iii', '3'], ['iv', '4'], ['v', '5'],
  ['vi', '6'], ['vii', '7'], ['viii', '8'], ['ix', '9'], ['x', '10'],
  ['xi', '11'], ['xii', '12'], ['xiii', '13'], ['xiv', '14'], ['xv', '15'],
  ['xvi', '16'], ['xvii', '17'], ['xviii', '18'], ['xix', '19'], ['xx', '20'],
])

// Converts a whole lower-case word such as "vii" to "7"; other words are
// returned unchanged.
export function convertRomanNumeralToDigits(word: string): string {
  return ROMAN_NUMERALS.get(word) ?? word
}
