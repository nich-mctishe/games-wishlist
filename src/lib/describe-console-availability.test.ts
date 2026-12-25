import { buildConsole } from '../testing/build-console'
import { buildGame } from '../testing/build-game'
import { describeConsoleAvailability } from './describe-console-availability'

const consoles = [
  buildConsole({ name: 'PlayStation 4', slug: 'ps4' }),
  buildConsole({ name: 'PlayStation 5', slug: 'ps5' }),
  buildConsole({ name: 'Mac', slug: 'mac' }),
]

describe('Testing describeConsoleAvailability game chosenConsole consoles', () => {
  describe('Given an owned game with ownedOn ["mac"]', () => {
    const game = buildGame({
      consoles: ['mac', 'ps5'],
      owned: true,
      ownedOn: ['mac'],
    })

    describe('When it is described', () => {
      it('Then it should say where it is owned, whichever tab is open', () => {
        expect(describeConsoleAvailability(game, 'ps5', consoles))
          .toBe('Owned on: Mac')
        expect(describeConsoleAvailability(game, 'all', consoles))
          .toBe('Owned on: Mac')
      })
    })
  })

  describe('Given an unowned game on ps4 and ps5 viewed under ps5', () => {
    const game = buildGame({ consoles: ['ps4', 'ps5'] })

    describe('When it is described', () => {
      it('Then it should list only the other consoles', () => {
        expect(describeConsoleAvailability(game, 'ps5', consoles))
          .toBe('Also on: PlayStation 4')
      })
    })
  })

  describe('Given an unowned game on ps4 and ps5 viewed under all consoles', () => {
    const game = buildGame({ consoles: ['ps4', 'ps5'] })

    describe('When it is described', () => {
      it('Then it should list every console it is available on', () => {
        expect(describeConsoleAvailability(game, 'all', consoles))
          .toBe('Available on: PlayStation 4, PlayStation 5')
      })
    })
  })

  describe('Given an unowned game on only the console being viewed', () => {
    describe('When it is described', () => {
      it('Then there is nothing extra to say', () => {
        expect(describeConsoleAvailability(
          buildGame({ consoles: ['ps5'] }),
          'ps5',
          consoles
        )).toBeUndefined()
      })
    })
  })
})
