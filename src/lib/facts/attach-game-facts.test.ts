import { buildGame } from '../../testing/build-game'
import { attachGameFacts } from './attach-game-facts'

describe('Testing attachGameFacts games:GameWithArt[] facts:GameFacts', () => {
  describe('Given facts for one of two games', () => {
    describe('When the facts are attached', () => {
      it('Then only that game should gain its summary and time to beat', () => {
        const result = attachGameFacts(
          [buildGame({ slug: 'stray' }), buildGame({ slug: 'alien' })],
          {
            stray: {
              igdbId: 1,
              summary: 'A cat.',
              genres: ['Adventure'],
              timeToBeat: { normalPaceHours: 6 },
            },
          }
        )

        expect(result[0]).toMatchObject({
          summary: 'A cat.',
          genres: ['Adventure'],
          timeToBeat: { normalPaceHours: 6 },
        })
        expect(result[1]).not.toHaveProperty('summary')
        expect(result[1]).not.toHaveProperty('genres')
        expect(result[1]).not.toHaveProperty('timeToBeat')
      })
    })
  })

  describe('Given an entry with only a time to beat', () => {
    describe('When the facts are attached', () => {
      it('Then the game should gain no summary', () => {
        const [game] = attachGameFacts(
          [buildGame({ slug: 'stray' })],
          { stray: { igdbId: 1, timeToBeat: { normalPaceHours: 6 } } }
        )

        expect(game).not.toHaveProperty('summary')
        expect(game.timeToBeat).toEqual({ normalPaceHours: 6 })
      })
    })
  })
})
