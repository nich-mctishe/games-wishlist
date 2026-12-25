import { loadIgdbOverrides } from './load-igdb-overrides'

describe('Testing loadIgdbOverrides igdbOverridesFile:string readFile:OptionalTextFileReader', () => {
  describe('Given no overrides file exists', () => {
    const readFile = vi.fn().mockResolvedValue(undefined)

    describe('When the overrides are loaded', () => {
      it('Then it should be an empty map', async () => {
        await expect(loadIgdbOverrides('o.yaml', readFile)).resolves.toEqual({})
      })
    })
  })

  describe('Given a file that overrides "stray" with id 42', () => {
    const readFile = vi.fn().mockResolvedValue('stray: 42\n')

    describe('When the overrides are loaded', () => {
      it('Then it should return that mapping', async () => {
        await expect(loadIgdbOverrides('o.yaml', readFile))
          .resolves.toEqual({ stray: 42 })
      })
    })
  })
})
