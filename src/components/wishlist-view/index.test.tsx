import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { buildConsole } from '../../testing/build-console'
import { buildGame } from '../../testing/build-game'
import { WishlistView } from './index'

const consoles = [
  buildConsole({ name: 'PlayStation 5', slug: 'ps5' }),
  buildConsole({ name: 'Mac', slug: 'mac', owned: true }),
]
const games = [
  buildGame({ name: 'Stray', slug: 'stray', consoles: ['ps5', 'mac'] }),
  buildGame({ name: 'Alien', slug: 'alien', consoles: ['mac'] }),
  buildGame({ name: 'Elden Ring', slug: 'elden-ring', consoles: ['ps5'] }),
]

const shownTitles = () =>
  within(screen.getByRole('list'))
    .getAllByRole('heading')
    .map((heading) => heading.textContent)

describe('Testing <WishlistView consoles:Console[] games:GameWithArt[]>', () => {
  afterEach(() => {
    window.history.replaceState(null, '', '/')
  })

  describe('Given three games and the address has no query', () => {
    beforeEach(() => {
      window.history.replaceState(null, '', '/')
      render(<WishlistView consoles={consoles} games={games} />)
    })

    describe('When it is rendered', () => {
      it('Then every game should show, sorted by name', () => {
        expect(shownTitles()).toEqual(['Alien', 'Elden Ring', 'Stray'])
      })

      it('And the count should match', () => {
        expect(screen.getByText('3 games')).toBeInTheDocument()
      })
    })

    describe('When the "PlayStation 5" tab is chosen', () => {
      it('Then only its games should show and the address should record it', async () => {
        await userEvent.click(screen.getByRole('tab', { name: /^PlayStation 5/ }))

        expect(shownTitles()).toEqual(['Elden Ring', 'Stray'])
        expect(window.location.search).toBe('?console=ps5')
      })
    })

    describe('When "eld" is typed into the search box', () => {
      it('Then the list should narrow and say how many remain', async () => {
        await userEvent.type(screen.getByRole('searchbox'), 'eld')

        expect(shownTitles()).toEqual(['Elden Ring'])
        expect(screen.getByText('1 game')).toBeInTheDocument()
      })
    })

    describe('When a search matches nothing', () => {
      it('Then it should show the empty message', async () => {
        await userEvent.type(screen.getByRole('searchbox'), 'zzz')

        expect(screen.getByRole('status'))
          .toHaveTextContent('No games match your filters.')
      })
    })
  })

  describe('Given the address is /?console=mac', () => {
    beforeEach(() => {
      window.history.replaceState(null, '', '/?console=mac')
      render(<WishlistView consoles={consoles} games={games} />)
    })

    describe('When it is rendered', () => {
      it('Then it should open on the Mac tab with only Mac games', () => {
        expect(screen.getByRole('tab', { name: /^Mac/ }))
          .toHaveAttribute('aria-selected', 'true')
        expect(shownTitles()).toEqual(['Alien', 'Stray'])
      })
    })
  })

  describe('Given three games and the address has no query', () => {
    beforeEach(() => {
      window.history.replaceState(null, '', '/')
      render(<WishlistView consoles={consoles} games={games} />)
    })

    describe('When a game title is clicked', () => {
      it('Then its details should open and the address should record it', async () => {
        await userEvent.click(screen.getByRole('button', { name: 'Alien' }))

        expect(screen.getByRole('dialog', { name: 'Alien' }))
          .toBeInTheDocument()
        expect(window.location.search).toBe('?game=alien')
      })
    })

    describe('When the details are open and then closed', () => {
      it('Then the dialog should go and the address should clear', async () => {
        await userEvent.click(screen.getByRole('button', { name: 'Alien' }))
        await userEvent.click(
          screen.getByRole('button', { name: 'Close game details' })
        )

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
        expect(window.location.search).toBe('')
      })
    })
  })

  describe('Given the address is /?game=stray', () => {
    describe('When it is rendered', () => {
      it('Then the details of that game should already be open', () => {
        window.history.replaceState(null, '', '/?game=stray')
        render(<WishlistView consoles={consoles} games={games} />)

        expect(screen.getByRole('dialog', { name: 'Stray' }))
          .toBeInTheDocument()
      })
    })
  })

  describe('Given the address names a game that does not exist', () => {
    describe('When it is rendered', () => {
      it('Then no details should open', () => {
        window.history.replaceState(null, '', '/?game=dreamcast-classic')
        render(<WishlistView consoles={consoles} games={games} />)

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      })
    })
  })
})
