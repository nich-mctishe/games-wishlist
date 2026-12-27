import { buildConsole } from '../../testing/build-console'
import { labelConsolesByOwnership } from './label-consoles-by-ownership'

const consoles = [
  buildConsole({ name: 'PlayStation 4', slug: 'ps4', owned: true }),
  buildConsole({ name: 'PlayStation 5', slug: 'ps5', owned: false }),
]

describe('Testing labelConsolesByOwnership slugs consoles', () => {
  describe('Given an owned console, a wanted one and an unknown slug', () => {
    describe('When they are labelled', () => {
      it('Then only the wanted one should be marked as wishlist', () => {
        expect(labelConsolesByOwnership(['ps4', 'ps5', 'handheld'], consoles))
          .toEqual(['PlayStation 4', 'PlayStation 5 (wishlist)', 'handheld'])
      })
    })
  })
})
