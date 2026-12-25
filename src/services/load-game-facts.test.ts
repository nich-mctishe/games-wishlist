import { loadGameFacts } from './load-game-facts'

describe('Testing loadGameFacts gameFactsFile:string readFile:Function', () => {
  describe('Given the file does not exist yet', () => {
    describe('When the summaries are loaded', () => {
      it('Then it should start with none', async () => {
        expect(await loadGameFacts('x.json', async () => undefined))
          .toEqual({})
      })
    })
  })

  describe('Given a file with one summary', () => {
    describe('When the summaries are loaded', () => {
      it('Then it should return it parsed', async () => {
        expect(await loadGameFacts(
          'x.json',
          async () => '{"stray":{"igdbId":1,"summary":"A cat."}}'
        )).toEqual({ stray: { igdbId: 1, summary: 'A cat.' } })
      })
    })
  })

  describe('Given a file that is not valid summaries JSON', () => {
    describe('When the summaries are loaded', () => {
      it('Then it should fail loudly', async () => {
        await expect(loadGameFacts('x.json', async () => '[]'))
          .rejects.toThrow()
      })
    })
  })
})
