import { render, screen } from '@testing-library/react'
import { buildConsole } from '../testing/build-console'
import { buildGame } from '../testing/build-game'
import HomePage from './page'

vi.mock('../services/load-wishlist-with-art', () => ({
  loadWishlistWithArt: vi.fn(async () => ({
    consoles: [buildConsole({ name: 'Mac', slug: 'mac' })],
    games: [buildGame({ name: 'Alien Isolation', consoles: ['mac'] })],
  })),
}))

describe('Testing <HomePage />', () => {
  describe('Given a wishlist with one game', () => {
    describe('When the page is rendered', () => {
      beforeEach(async () => {
        render(await HomePage())
      })

      it('Then it should have a single level-one heading for the site', () => {
        expect(screen.getByRole('heading', {
          level: 1,
          name: 'Video Games Wishlist',
        })).toBeInTheDocument()
      })

      it('And the heading should not be visible on screen', () => {
        expect(screen.getByRole('heading', { level: 1 })).toHaveStyle({
          position: 'absolute',
          width: '1px',
        })
      })

      it('And it should list the game from the loaded wishlist', () => {
        expect(screen.getByRole('heading', { name: 'Alien Isolation' }))
          .toBeInTheDocument()
      })

      it('And it should credit IGDB for the cover art and game details', () => {
        expect(screen.getByRole('link', { name: 'IGDB.com' }))
          .toHaveAttribute('href', 'https://www.igdb.com')
      })

      it('And it should be wrapped in a main landmark', () => {
        expect(screen.getByRole('main')).toBeInTheDocument()
      })
    })
  })

  describe('Given the wishlist fails validation while loading', () => {
    describe('When the page is rendered', () => {
      it('Then the error should propagate so the build fails loudly', async () => {
        const { loadWishlistWithArt } = await import(
          '../services/load-wishlist-with-art'
        )

        vi.mocked(loadWishlistWithArt)
          .mockRejectedValueOnce(new Error('The wishlist has 1 problem(s)'))

        await expect(HomePage()).rejects.toThrow('The wishlist has 1 problem')
      })
    })
  })
})
