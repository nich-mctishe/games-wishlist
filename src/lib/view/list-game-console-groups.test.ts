import { buildConsole } from '../../testing/build-console'
import { buildGame } from '../../testing/build-game'
import { listGameConsoleGroups } from './list-game-console-groups'

const consoles = [
  buildConsole({ name: 'PlayStation 5', slug: 'ps5', owned: false }),
  buildConsole({ name: 'Mac', slug: 'mac', owned: true }),
]

describe('Testing listGameConsoleGroups game:Game consoles:Console[]', () => {
  describe('Given a game owned on the Mac and also available on ps5, listed Mac first', () => {
    describe('When the groups are listed', () => {
      it('Then it should list where it is owned, then where it is available', () => {
        expect(listGameConsoleGroups(
          buildGame({
            consoles: ['mac', 'ps5'],
            owned: true,
            ownedOn: ['mac'],
          }),
          consoles
        )).toEqual([
          {
            heading: 'Owned on',
            consoles: [{ slug: 'mac', label: 'Mac', consoleOwned: true }],
          },
          {
            heading: 'Available on',
            consoles: [
              {
                slug: 'ps5',
                label: 'PlayStation 5 (wishlist)',
                consoleOwned: false,
              },
              { slug: 'mac', label: 'Mac', consoleOwned: true },
            ],
          },
        ])
      })
    })
  })

  describe('Given a game that is not owned', () => {
    describe('When the groups are listed', () => {
      it('Then it should only have the available row', () => {
        expect(listGameConsoleGroups(
          buildGame({ consoles: ['ps5'] }),
          consoles
        ).map(({ heading }) => heading)).toEqual(['Available on'])
      })
    })
  })

  describe('Given a game listed on a console that does not exist', () => {
    describe('When the groups are listed', () => {
      it('Then the unknown console should be left out', () => {
        expect(listGameConsoleGroups(
          buildGame({ consoles: ['dreamcast', 'mac'] }),
          consoles
        )[0].consoles.map(({ slug }) => slug)).toEqual(['mac'])
      })
    })
  })

  describe('Given an owned game that records no console it is owned on', () => {
    describe('When the groups are listed', () => {
      it('Then it should skip the owned row rather than show it empty', () => {
        expect(listGameConsoleGroups(
          buildGame({ consoles: ['mac'], owned: true }),
          consoles
        ).map(({ heading }) => heading)).toEqual(['Available on'])
      })
    })
  })
})
