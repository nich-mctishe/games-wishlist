import { buildConsole } from '../../testing/build-console'
import { buildGame } from '../../testing/build-game'
import { findConsoleAvailabilityChanges } from './find-console-availability-changes'

const consoles = [
  buildConsole({ slug: 'ps5', igdbPlatformIds: [167] }),
  buildConsole({ slug: 'pc', igdbPlatformIds: [6] }),
  buildConsole({ slug: 'mac', igdbPlatformIds: [14] }),
  buildConsole({ slug: 'unmapped' }),
]

describe('Testing findConsoleAvailabilityChanges game igdbPlatforms consoles', () => {
  describe('Given a Mac-only game that IGDB lists on PC and PS5', () => {
    const game = buildGame({ name: 'Anno', slug: 'anno', consoles: ['mac'] })

    describe('When the availability is compared', () => {
      it('Then it should add PC and PS5 and flag the Mac', () => {
        expect(findConsoleAvailabilityChanges(game, [6, 167], consoles))
          .toEqual({
            slug: 'anno',
            name: 'Anno',
            add: ['ps5', 'pc'],
            remove: ['mac'],
          })
      })
    })
  })

  describe('Given a game whose consoles already match IGDB', () => {
    describe('When the availability is compared', () => {
      it('Then there should be nothing to change', () => {
        const game = buildGame({ consoles: ['ps5', 'pc'] })

        expect(findConsoleAvailabilityChanges(game, [167, 6], consoles))
          .toBeUndefined()
      })
    })
  })

  describe('Given IGDB lists no platforms, or none at all', () => {
    describe('When the availability is compared', () => {
      it('Then nothing should be suggested, because unknown is not none', () => {
        const game = buildGame({ consoles: ['mac'] })

        expect(findConsoleAvailabilityChanges(game, [], consoles))
          .toBeUndefined()
        expect(findConsoleAvailabilityChanges(game, undefined, consoles))
          .toBeUndefined()
      })
    })
  })

  describe('Given a game owned on a console IGDB does not list', () => {
    describe('When the availability is compared', () => {
      it('Then that console should never be suggested for removal', () => {
        const game = buildGame({
          consoles: ['mac', 'ps5'],
          owned: true,
          ownedOn: ['mac'],
        })

        expect(findConsoleAvailabilityChanges(game, [167], consoles))
          .toBeUndefined()
      })
    })
  })

  describe('Given a console without IGDB platform ids', () => {
    describe('When the availability is compared', () => {
      it('Then it should be left alone', () => {
        const game = buildGame({ consoles: ['unmapped'] })

        expect(findConsoleAvailabilityChanges(game, [167], consoles))
          .toMatchObject({ add: ['ps5'], remove: [] })
      })
    })
  })
})
