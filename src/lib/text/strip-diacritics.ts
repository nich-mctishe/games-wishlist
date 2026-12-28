export function stripDiacritics(text: string): string {
  return text.normalize('NFKD').replace(/\p{Diacritic}/gu, '')
}
