import { isTestFile } from './is-test-file'

describe('Testing isTestFile fileName:string', () => {
  describe('Given a unit test file name', () => {
    describe('When it is checked', () => {
      it('Then it should be a test file', () => {
        expect(isTestFile('sort-games.test.ts')).toBe(true)
        expect(isTestFile('index.test.tsx')).toBe(true)
      })
    })
  })

  describe('Given a source file name', () => {
    describe('When it is checked', () => {
      it('Then it should not be a test file', () => {
        expect(isTestFile('sort-games.ts')).toBe(false)
        expect(isTestFile('latest.tsx')).toBe(false)
      })
    })
  })
})
