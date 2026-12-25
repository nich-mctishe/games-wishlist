import { buildConsole } from '../testing/build-console'
import { resolveConsoleNames } from './resolve-console-names'

describe('Testing resolveConsoleNames slugs:string[] consoles:Console[]', () => {
  const consoles = [
    buildConsole({ name: 'PlayStation 5', slug: 'ps5' }),
    buildConsole({ name: 'Mac', slug: 'mac' }),
  ]

  describe('Given known slugs and one unknown slug', () => {
    describe('When the names are resolved', () => {
      it('Then known slugs become names and the unknown one stays visible', () => {
        expect(resolveConsoleNames(['mac', 'ps5', 'dreamcast'], consoles))
          .toEqual(['Mac', 'PlayStation 5', 'dreamcast'])
      })
    })
  })

  describe('Given no slugs', () => {
    describe('When the names are resolved', () => {
      it('Then it should return an empty list', () => {
        expect(resolveConsoleNames([], consoles)).toEqual([])
      })
    })
  })
})
