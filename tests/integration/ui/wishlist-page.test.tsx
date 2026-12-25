import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import HomePage from '../../../src/app/page'
import { loadWishlist } from '../../../src/services/load-wishlist'
import type { Wishlist } from '../../../src/types/wishlist'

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
          screen.getByRole('tab', { name: 'Nintendo Switch' })
        )

        expect(shownTitles()).toEqual(expected)
        expect(window.location.search).toBe('?console=nintendo-switch')
      })
    })

    describe('When the visitor hides owned games', () => {
      it('Then no owned game should be listed', async () => {
        const ownedNames = wishlist!.games
          .filter(({ owned }) => owned)
          .map(({ name }) => name)

        await userEvent.click(
          screen.getByRole('switch', { name: 'Hide owned games' })
        )

        expect(ownedNames.length).toBeGreaterThan(0)
        expect(shownTitles()).not.toEqual(expect.arrayContaining(ownedNames))
        expect(screen.getAllByRole('listitem')).toHaveLength(
          wishlist!.games.length - ownedNames.length
        )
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

    describe('When the visitor searches for something that is not there', () => {
      it('Then they should see the empty message', async () => {
        await userEvent.type(screen.getByRole('searchbox'), 'qqqqqq')

        expect(screen.getByRole('status')).toBeInTheDocument()
      })
    })

    describe('When the visitor uses only the keyboard to change console', () => {
      it('Then the arrow keys should move between tabs and Enter selects', async () => {
        screen.getByRole('tab', { name: 'All consoles' }).focus()

        await userEvent.keyboard('{ArrowRight}{Enter}')

        expect(window.location.search).toBe(
          `?console=${wishlist!.consoles[0].slug}`
        )
      })
    })
  })

  describe('Given a visitor follows a shared link to /?console=mac&hideOwned=1&sort=played', () => {
    beforeEach(async () => {
      window.history.replaceState(
        null,
        '',
        '/?console=mac&hideOwned=1&sort=played'
      )
      render(await HomePage())
    })

    describe('When the page renders', () => {
      it('Then the controls and the list should already reflect the link', () => {
        expect(screen.getByRole('tab', { name: 'Mac' }))
          .toHaveAttribute('aria-selected', 'true')
        expect(screen.getByRole('switch', { name: 'Hide owned games' }))
          .toBeChecked()
        expect(screen.getByRole('combobox', { name: 'Sort by' }))
          .toHaveValue('played')

        const expected = wishlist!.games.filter(
          ({ consoles, owned }) => consoles.includes('mac') && !owned
        )

        expect(screen.getAllByRole('listitem')).toHaveLength(expected.length)
      })
    })
  })
})
