import { isPreferredGameType } from './is-preferred-game-type'

describe('Testing isPreferredGameType type:string|undefined', () => {
  describe.each([
    ['Main Game', true],
    ['Remake', true],
    ['Remaster', true],
    ['Expanded Game', true],
    ['Port', true],
    ['Bundle', false],
    ['DLC', false],
    ['Mod', false],
    ['Update', false],
    ['Pack / Addon', false],
    [undefined, true],
  ])('Given the release type %s', (type, expected) => {
    describe('When it is checked', () => {
      it(`Then it should be ${expected}`, () => {
        expect(isPreferredGameType(type)).toBe(expected)
      })
    })
  })
})
