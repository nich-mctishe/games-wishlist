import { buildGame } from '../../testing/build-game'
import { findGamesNeedingFacts } from './find-games-needing-facts'

const entry = (igdbId: number) => ({
  igdbId,
  igdbName: 'x',
  imageId: 'co1',
  matchKind: 'exact' as const,
})
const timeToBeat = { normalPaceHours: 10 }
const genres = ['Action']

describe('Testing findGamesNeedingFacts games manifest facts', () => {
  const games = [
    buildGame({ slug: 'complete' }),
    buildGame({ slug: 'new' }),
    buildGame({ slug: 'changed' }),
    buildGame({ slug: 'no-time' }),
    buildGame({ slug: 'no-summary' }),
    buildGame({ slug: 'no-genres' }),
    buildGame({ slug: 'unmatched' }),
  ]
  const manifest = {
    complete: entry(1),
    new: entry(2),
    changed: entry(4),
    'no-time': entry(5),
    'no-summary': entry(6),
    'no-genres': entry(8),
  }
  const facts = {
    complete: { igdbId: 1, summary: 'Saved.', genres, timeToBeat },
    changed: { igdbId: 3, summary: 'Old game.', genres, timeToBeat },
    'no-time': { igdbId: 5, summary: 'Saved.', genres },
    'no-summary': { igdbId: 6, genres, timeToBeat },
    'no-genres': { igdbId: 8, summary: 'Saved.', timeToBeat },
  }

  describe('Given complete, new, changed-id, partial and unmatched games', () => {
    describe('When the games needing facts are found', () => {
      it('Then everything except the complete and unmatched games should be asked for', () => {
        expect(findGamesNeedingFacts(games, manifest, facts)).toEqual([
          { slug: 'new', igdbId: 2 },
          { slug: 'changed', igdbId: 4 },
          { slug: 'no-time', igdbId: 5 },
          { slug: 'no-summary', igdbId: 6 },
          { slug: 'no-genres', igdbId: 8 },
        ])
      })
    })
  })
})
