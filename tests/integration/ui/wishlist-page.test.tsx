import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import HomePage from '../../../src/app/page'
import { loadWishlist } from '../../../src/services/load-wishlist'
import type { Wishlist } from '../../../src/types/wishlist/wishlist'

// Integration: the real page, real wishlist.yaml read from disk, real loader
// and validation, real URL state and real MUI components working together.

const shownTitles = () =>
  within(screen.getByRole('list'))
    .getAllByRole('heading')
    .map((heading) => heading.textContent)

describe('Integration: the wishlist page built from config/wishlist.yaml', () => {
  let wishlist: Wishlist | null = null

  beforeAll(async () => {
    wishlist = await loadWishlist('config/wishlist.yaml')
  })

  afterAll(() => {
    wishlist = null
  })

  afterEach(() => {
    window.history.replaceState(null, '', '/')
  })

  describe('Given a visitor opens the page with no query', () => {
    beforeEach(async () => {
      render(await HomePage())
    })

    describe('When it first renders', () => {
      it('Then every game in the YAML should be listed', () => {
        expect(screen.getAllByRole('listitem'))
          .toHaveLength(wishlist!.games.length)
      })

      it('And there should be a tab for every console plus "All consoles"', () => {
        expect(screen.getAllByRole('tab'))
          .toHaveLength(wishlist!.consoles.length + 1)
      })
    })

    describe('When the visitor picks the Nintendo Switch tab', () => {
      it('Then exactly the Switch games should remain', async () => {
        const expected = wishlist!.games
          .filter(({ consoles }) => consoles.includes('nintendo-switch'))
          .map(({ name }) => name)
          .sort((first, second) => first.localeCompare(second))

        await userEvent.click(
          screen.getByRole('tab', { name: /^Nintendo Switch(?! 2)/ })
        )

        expect(shownTitles()).toEqual(expected)
        expect(window.location.search).toBe('?console=nintendo-switch')
      })
    })

    describe('When the visitor picks the Nintendo Switch 2 tab', () => {
      it('Then exactly the Switch 2 games should remain', async () => {
        const expected = wishlist!.games
          .filter(({ consoles }) => consoles.includes('nintendo-switch-2'))
          .map(({ name }) => name)
          .sort((first, second) => first.localeCompare(second))

        await userEvent.click(
          screen.getByRole('tab', { name: /^Nintendo Switch 2/ })
        )

        expect(expected.length).toBeGreaterThan(1)
        expect(shownTitles()).toEqual(expected)
        expect(window.location.search).toBe('?console=nintendo-switch-2')
      })
    })

    describe('When the visitor shows only the wishlist', () => {
      it('Then no owned game should be listed', async () => {
        const ownedNames = wishlist!.games
          .filter(({ owned }) => owned)
          .map(({ name }) => name)

        await userEvent.click(screen.getByRole('button', { name: 'Wishlist' }))

        expect(ownedNames.length).toBeGreaterThan(0)
        expect(shownTitles()).not.toEqual(expect.arrayContaining(ownedNames))
        expect(screen.getAllByRole('listitem')).toHaveLength(
          wishlist!.games.length - ownedNames.length
        )
      })
    })

    describe('When the visitor shows only the library', () => {
      it('Then only owned games should be listed', async () => {
        const ownedNames = wishlist!.games
          .filter(({ owned }) => owned)
          .map(({ name }) => name)

        await userEvent.click(screen.getByRole('button', { name: 'Library' }))

        expect(ownedNames.length).toBeGreaterThan(0)
        expect([...shownTitles()].sort()).toEqual([...ownedNames].sort())
      })
    })

    describe('When the visitor shows the library under the PlayStation 4', () => {
      it('Then only games owned on the PlayStation 4 should be listed, not ones merely available there', async () => {
        const ownedOnPlayStationFour = wishlist!.games
          .filter(({ ownedOn }) => ownedOn?.includes('ps4'))
          .map(({ name }) => name)
        const ownedElsewhereButAvailable = wishlist!.games
          .filter(({ consoles, ownedOn }) =>
            consoles.includes('ps4') && !ownedOn?.includes('ps4'))
          .map(({ name }) => name)

        await userEvent.click(screen.getByRole('button', { name: 'Library' }))
        await userEvent.click(
          screen.getByRole('tab', { name: /^PlayStation 4/ })
        )

        expect(ownedOnPlayStationFour.length).toBeGreaterThan(0)
        expect(ownedElsewhereButAvailable.length).toBeGreaterThan(0)
        expect([...shownTitles()].sort())
          .toEqual([...ownedOnPlayStationFour].sort())
      })
    })

    describe('When the visitor searches for "zelda" and sorts by name', () => {
      it('Then only Zelda games should show, alphabetically', async () => {
        await userEvent.type(screen.getByRole('searchbox'), 'zelda')

        const titles = shownTitles()

        expect(titles.length).toBeGreaterThan(1)
        expect(titles.every((title) => /zelda/i.test(title!))).toBe(true)
        expect(titles).toEqual([...titles].sort((first, second) =>
          first!.localeCompare(second!)))
      })
    })

    describe('When the visitor chooses games of 10 to 25 hours', () => {
      it('Then every game shown should say it takes 10 to 25 hours', async () => {
        await userEvent.selectOptions(
          screen.getByRole('combobox', { name: 'Hours to beat' }),
          '10-to-25'
        )

        const cards = screen.getAllByRole('listitem')
        const hours = cards.map((card) =>
          Number(/About (\d+) h to beat/.exec(card.textContent ?? '')?.[1]))

        expect(cards.length).toBeGreaterThan(0)
        expect(cards.length).toBeLessThan(wishlist!.games.length)
        expect(hours.every((value) => value >= 10 && value < 25)).toBe(true)
        expect(window.location.search).toBe('?hours=10-to-25')
      })
    })

    describe('When the visitor looks up Firewatch, owned on the PlayStation 4 only', () => {
      it('Then only the PlayStation 4 should say the game is owned', async () => {
        await userEvent.type(screen.getByRole('searchbox'), 'firewatch')

        const card = screen.getByRole('listitem')

        expect(within(card).getByRole('img', {
          name: 'PlayStation 4: you own this game here',
        })).toBeInTheDocument()
        expect(within(card).getByRole('img', {
          name: 'Nintendo Switch: you have the console, not this game',
        })).toBeInTheDocument()
        // The card's own Owned and Played chips use the same icon, so count
        // only the ticks inside the console pills.
        const pills = within(card).getByRole('group', {
          name: 'Available on, for Firewatch',
        })

        expect(within(pills).getAllByTestId('CheckCircleIcon')).toHaveLength(1)
      })
    })

    describe('When the visitor searches for something that is not there', () => {
      it('Then they should see the empty message', async () => {
        await userEvent.type(screen.getByRole('searchbox'), 'qqqqqq')

        expect(screen.getByRole('status')).toBeInTheDocument()
      })
    })

    describe('When the visitor opens an owned game and then presses Escape', () => {
      it('Then its details should list where it is owned and available, then close', async () => {
        const game = wishlist!.games.find(
          ({ owned, ownedOn }) => owned && ownedOn?.length
        )!
        const consoleName = (slug: string) =>
          wishlist!.consoles.find((candidate) => candidate.slug === slug)!.name

        await userEvent.click(screen.getByRole('button', { name: game.name }))

        const dialog = screen.getByRole('dialog', { name: game.name })
        const owned = within(dialog).getByRole('list', {
          name: `Owned on for ${game.name}`,
        })

        expect(window.location.search).toBe(`?game=${game.slug}`)
        expect(within(owned).getAllByRole('listitem').map(
          (item) => item.textContent
        )).toEqual(game.ownedOn!.map(consoleName))
        expect(within(dialog).getByRole('list', {
          name: `Available on for ${game.name}`,
        })).toBeInTheDocument()

        await userEvent.keyboard('{Escape}')

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
        expect(window.location.search).toBe('')
      })
    })

    describe('When the visitor uses only the keyboard to change console', () => {
      it('Then the arrow keys should move between tabs and Enter selects', async () => {
        screen.getByRole('tab', { name: 'All consoles' }).focus()

        await userEvent.keyboard('{ArrowDown}{Enter}')

        expect(window.location.search).toBe(
          `?console=${wishlist!.consoles[0].slug}`
        )
      })
    })
  })

  describe('Given a visitor follows a shared link to /?console=mac&show=wishlist&sort=played', () => {
    beforeEach(async () => {
      window.history.replaceState(
        null,
        '',
        '/?console=mac&show=wishlist&sort=played'
      )
      render(await HomePage())
    })

    describe('When the page renders', () => {
      it('Then the controls and the list should already reflect the link', () => {
        expect(screen.getByRole('tab', { name: /^Mac/ }))
          .toHaveAttribute('aria-selected', 'true')
        expect(screen.getByRole('button', { name: 'Wishlist' }))
          .toHaveAttribute('aria-pressed', 'true')
        expect(screen.getByRole('combobox', { name: 'Sort by' }))
          .toHaveValue('played')

        const expected = wishlist!.games.filter(
          ({ consoles, owned }) => consoles.includes('mac') && !owned
        )

        expect(screen.getAllByRole('listitem')).toHaveLength(expected.length)
      })
    })
  })

  describe('Given a visitor follows a shared link to /?hours=under-10', () => {
    beforeEach(async () => {
      window.history.replaceState(null, '', '/?hours=under-10')
      render(await HomePage())
    })

    describe('When the page renders', () => {
      it('Then the control and the list should already reflect the link', () => {
        expect(screen.getByRole('combobox', { name: 'Hours to beat' }))
          .toHaveValue('under-10')

        const hours = screen.getAllByRole('listitem').map((card) =>
          Number(/About (\d+) h to beat/.exec(card.textContent ?? '')?.[1]))

        expect(hours.length).toBeGreaterThan(0)
        expect(hours.every((value) => value < 10)).toBe(true)
      })
    })
  })
})
