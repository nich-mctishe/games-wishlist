import { z } from 'zod'
import { convertSchemaIssues } from './convert-schema-issues'

describe('Testing convertSchemaIssues schemaIssues:ZodIssue[]', () => {
  describe('Given a nested schema failure at games[2].name', () => {
    const schema = z.object({
      games: z.array(z.object({ name: z.string() })),
    })
    const result = schema.safeParse({
      games: [{ name: 'a' }, { name: 'b' }, { name: 3 }],
    })

    describe('When the issues are converted', () => {
      it('Then it should build a readable path and keep the message', () => {
        expect(convertSchemaIssues(
          result.success ? [] : result.error.issues
        )).toEqual([{
          code: 'schema',
          path: 'games[2].name',
          message: 'Invalid input: expected string, received number',
        }])
      })
    })
  })

  describe('Given a failure at the top-level key "consoles"', () => {
    const result = z.object({ consoles: z.array(z.string()) })
      .safeParse({ consoles: 'nope' })

    describe('When the issues are converted', () => {
      it('Then the path should be just the key', () => {
        expect(convertSchemaIssues(
          result.success ? [] : result.error.issues
        )[0].path).toBe('consoles')
      })
    })
  })

  describe('Given no issues', () => {
    describe('When the issues are converted', () => {
      it('Then it should return an empty list', () => {
        expect(convertSchemaIssues([])).toEqual([])
      })
    })
  })
})
