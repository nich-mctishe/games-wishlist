import { buildGame } from '../../testing/build-game'
import { findGamesNeedingCovers } from './find-games-needing-covers'

const entry = {
  igdbId: 1,
  igdbName: 'Stray',
  imageId: 'costray',
  matchKind: 'exact' as const,
}

describe('Testing findGamesNeedingCovers games:Game[] manifest:ArtManifest refreshSlugs:string[]', () => {
  const matched = buildGame({ slug: 'matched' })
  const unmatched = buildGame({ slug: 'unmatched' })
  const games = [matched, unmatched]

  describe('Given one game with a recorded match and one without', () => {
    describe('When the games needing covers are found', () => {
      it('Then only the game without a match should be listed', () => {
        expect(findGamesNeedingCovers(games, { matched: entry }, []))
          .toEqual([unmatched])
      })
    })
  })

  describe('Given the matched game is named for a refresh', () => {
    describe('When the games needing covers are found', () => {
      it('Then it should be listed again with the unmatched one', () => {
        expect(findGamesNeedingCovers(games, { matched: entry }, ['matched']))
          .toEqual(games)
      })
    })
  })

  describe('Given every game has a match', () => {
    describe('When the games needing covers are found', () => {
      it('Then none should be listed', () => {
        expect(findGamesNeedingCovers(
          games,
          { matched: entry, unmatched: entry },
          []
        )).toEqual([])
      })
    })
  })
})
