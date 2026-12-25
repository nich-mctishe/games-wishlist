import { formatValidationIssues } from './format-validation-issues'

describe('Testing formatValidationIssues issues:ValidationIssue[]', () => {
  describe('Given two issues', () => {
    const issues = [
      { code: 'schema' as const, path: 'games[0]', message: 'bad key' },
      { code: 'duplicate-slug' as const, path: 'games[1].slug', message: 'dup' },
    ]

    describe('When they are formatted', () => {
      it('Then it should print one indented line per issue with its code', () => {
        expect(formatValidationIssues(issues)).toBe(
          '  - games[0]: bad key [schema]\n' +
          '  - games[1].slug: dup [duplicate-slug]'
        )
      })
    })
  })

  describe('Given no issues', () => {
    describe('When they are formatted', () => {
      it('Then it should return an empty string', () => {
        expect(formatValidationIssues([])).toBe('')
      })
    })
  })
})
