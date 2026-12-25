import { buildGame } from '../testing/build-game'
import { buildIgdbGame } from '../testing/build-igdb-game'
import type { IgdbClient } from '../types/igdb/igdb-client'
import type { IgdbTimeToBeat } from '../types/igdb/igdb-time-to-beat'
import { syncGameFacts } from './sync-game-facts'

const entry = (igdbId: number) => ({
  igdbId,
  igdbName: 'x',
  imageId: 'co1',
  matchKind: 'exact' as const,
})

const buildClient = (
  findByIds: IgdbClient['findByIds'],
  findTimesToBeat: IgdbClient['findTimesToBeat']
): IgdbClient => ({
  authenticate: vi.fn(),
  searchByName: vi.fn(),
  findById: vi.fn(),
  findByIds,
  findTimesToBeat,
})

const row = (game_id: number, normally: number): IgdbTimeToBeat => ({
  game_id,
  normally,
  count: 3,
})

describe('Testing syncGameFacts input client', () => {
  const complete = {
    igdbId: 1,
    summary: 'Saved.',
    genres: ['Action'],
    timeToBeat: { normalPaceHours: 5 },
  }
  const games = [
    buildGame({ slug: 'complete' }),
    buildGame({ slug: 'new' }),
    buildGame({ slug: 'summary-only' }),
    buildGame({ slug: 'neither' }),
    buildGame({ slug: 'unmatched' }),
  ]
  const manifest = {
    complete: entry(1),
    new: entry(2),
    'summary-only': entry(3),
    neither: entry(4),
  }
  const facts = {
    complete,
    'summary-only': { igdbId: 3, summary: 'Kept summary.' },
    gone: { igdbId: 9, summary: 'No longer on the wishlist.' },
  }

  describe('Given a new game, a summary-only game, an empty game and an unmatched game', () => {
    const findByIds = vi.fn().mockResolvedValue([
      buildIgdbGame({
        id: 2,
        summary: 'Fresh.',
        genres: [{ name: 'Adventure' }, { name: 'Indie' }],
      }),
      buildIgdbGame({ id: 3 }),
      buildIgdbGame({ id: 4 }),
    ])
    const findTimesToBeat = vi.fn().mockResolvedValue([
      row(2, 36000),
      row(3, 7200),
      { game_id: 4, count: 2 },
    ])
    let result: Awaited<ReturnType<typeof syncGameFacts>> | null = null

    describe('When the facts are synced', () => {
      beforeEach(async () => {
        result = await syncGameFacts(
          { games, manifest, facts },
          buildClient(findByIds, findTimesToBeat)
        )
      })

      afterEach(() => {
        result = null
      })

      it('Then it should ask IGDB only about the games missing something', () => {
        expect(findByIds).toHaveBeenCalledWith([2, 3, 4])
        expect(findTimesToBeat).toHaveBeenCalledWith([2, 3, 4])
      })

      it('And it should keep complete entries, merge new facts into partial ones and drop departed games', () => {
        expect(result!.facts).toEqual({
          complete,
          new: {
            igdbId: 2,
            summary: 'Fresh.',
            genres: ['Adventure', 'Indie'],
            timeToBeat: { normalPaceHours: 10, reportCount: 3 },
          },
          'summary-only': {
            igdbId: 3,
            summary: 'Kept summary.',
            timeToBeat: { normalPaceHours: 2, reportCount: 3 },
          },
        })
      })

      it('And it should say what was updated, what is still missing and what was skipped', () => {
        expect(result).toMatchObject({
          updated: ['new', 'summary-only'],
          withoutSummary: ['neither'],
          withoutGenres: ['summary-only', 'neither'],
          withoutTimeToBeat: ['neither'],
          withoutIgdbMatch: ['unmatched'],
          alreadyComplete: 1,
        })
      })
    })
  })

  describe('Given every matched game is already complete', () => {
    describe('When the facts are synced', () => {
      it('Then it should not contact IGDB at all', async () => {
        const findByIds = vi.fn()
        const findTimesToBeat = vi.fn()

        await syncGameFacts(
          {
            games: [buildGame({ slug: 'complete' })],
            manifest: { complete: entry(1) },
            facts: { complete },
          },
          buildClient(findByIds, findTimesToBeat)
        )

        expect(findByIds).not.toHaveBeenCalled()
        expect(findTimesToBeat).not.toHaveBeenCalled()
      })
    })
  })

  describe('Given the saved entry belongs to a different IGDB game than the match now', () => {
    describe('When the facts are synced', () => {
      it('Then the stale summary and time should be discarded, not carried over', async () => {
        const result = await syncGameFacts(
          {
            games: [buildGame({ slug: 'complete' })],
            manifest: { complete: entry(7) },
            facts: { complete },
          },
          buildClient(
            vi.fn().mockResolvedValue([buildIgdbGame({ id: 7 })]),
            vi.fn().mockResolvedValue([])
          )
        )

        expect(result.facts).toEqual({})
        expect(result.withoutSummary).toEqual(['complete'])
      })
    })
  })
})
