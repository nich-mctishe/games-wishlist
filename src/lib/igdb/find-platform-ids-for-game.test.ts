import { buildConsole } from '../../testing/build-console'
import { findPlatformIdsForGame } from './find-platform-ids-for-game'

describe('Testing findPlatformIdsForGame game consoles', () => {
  const consoles = [
    buildConsole({ slug: 'ps4', igdbPlatformIds: [48] }),
    buildConsole({ slug: 'ps5', igdbPlatformIds: [167] }),
    buildConsole({ slug: 'switch', igdbPlatformIds: [130, 508] }),
    buildConsole({ slug: 'mac' }),
  ]

  describe('Given a game on ps4, ps5 and a console with no platform ids', () => {
    describe('When the platforms are found', () => {
      it('Then it should list the ids of those consoles only', () => {
        expect(findPlatformIdsForGame(
          { consoles: ['ps4', 'ps5', 'mac'] },
          consoles
        )).toEqual([48, 167])
      })
    })
  })

  describe('Given a console listing two platforms', () => {
    describe('When the platforms are found', () => {
      it('Then it should include both', () => {
        expect(findPlatformIdsForGame({ consoles: ['switch'] }, consoles))
          .toEqual([130, 508])
      })
    })
  })

  describe('Given two consoles that share a platform id', () => {
    describe('When the platforms are found', () => {
      it('Then each id should appear once', () => {
        expect(findPlatformIdsForGame({ consoles: ['a', 'b'] }, [
          buildConsole({ slug: 'a', igdbPlatformIds: [6] }),
          buildConsole({ slug: 'b', igdbPlatformIds: [6] }),
        ])).toEqual([6])
      })
    })
  })
})
