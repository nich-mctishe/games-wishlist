import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { buildConsole } from '../../testing/build-console'
import { buildGame } from '../../testing/build-game'
import { GameDetails } from './index'

const consoles = [
  buildConsole({ name: 'PlayStation 5', slug: 'ps5', owned: false }),
  buildConsole({ name: 'Mac', slug: 'mac', owned: true }),
]

describe('Testing <GameDetails game:GameWithArt consoles:Console[] onClose:Function>', () => {
  describe('Given a game owned on Mac, also on ps5, with art and a summary', () => {
    const onClose = vi.fn()

    beforeEach(() => {
      render(
        <GameDetails
          game={{
            ...buildGame({
              name: 'Stray',
              slug: 'stray',
              consoles: ['mac', 'ps5'],
              owned: true,
              ownedOn: ['mac'],
            }),
            artUrl: '/art/stray.jpg',
            summary: 'A stray cat explores a neon city.',
            genres: ['Adventure', 'Indie'],
            timeToBeat: {
              quickRunHours: 4,
              normalPaceHours: 6,
              completionistHours: 9,
              reportCount: 12,
            },
          }}
          consoles={consoles}
          onClose={onClose}
        />
      )
    })

    describe('When it is rendered', () => {
      it('Then it should be a dialog named after the game', () => {
        expect(screen.getByRole('dialog', { name: 'Stray' }))
          .toBeInTheDocument()
      })

      it('And it should show the cover art and the summary', () => {
        expect(screen.getByAltText('Cover art for Stray'))
          .toHaveAttribute('src', '/art/stray.jpg')
        expect(screen.getByText('A stray cat explores a neon city.'))
          .toBeInTheDocument()
      })

      it('And it should list its genres', () => {
        const genres = screen.getByRole('list', { name: 'Genres for Stray' })

        expect(within(genres).getAllByRole('listitem')
          .map((item) => item.textContent)).toEqual(['Adventure', 'Indie'])
      })

      it('And it should list how long it takes to beat, and how sure that is', () => {
        const times = screen.getByRole('list', { name: 'Time to beat Stray' })

        expect(within(times).getAllByRole('listitem')
          .map((item) => item.textContent)).toEqual([
          'Quick run: 4 h',
          'Normal pace: 6 h',
          'Everything: 9 h',
        ])
        expect(screen.getByText('Based on 12 player reports'))
          .toBeInTheDocument()
      })

      it('And it should say whether it is owned and played', () => {
        expect(screen.getByText('Owned')).toBeInTheDocument()
        expect(screen.getByText('Not played')).toBeInTheDocument()
      })

      it('And it should list where it is owned as pills', () => {
        const owned = screen.getByRole('list', { name: 'Owned on for Stray' })

        expect(within(owned).getAllByRole('listitem')
          .map((item) => item.textContent)).toEqual(['Mac'])
      })

      it('And it should list every console it is available on as pills', () => {
        const available = screen.getByRole('list', {
          name: 'Available on for Stray',
        })

        expect(within(available).getAllByRole('listitem')
          .map((item) => item.textContent))
          .toEqual(['PlayStation 5 (wishlist)', 'Mac'])
      })
    })

    describe('When the close button is clicked', () => {
      it('Then it should ask to close', async () => {
        await userEvent.click(
          screen.getByRole('button', { name: 'Close game details' })
        )

        expect(onClose).toHaveBeenCalled()
      })
    })

    describe('When Escape is pressed', () => {
      it('Then it should ask to close', async () => {
        await userEvent.keyboard('{Escape}')

        expect(onClose).toHaveBeenCalled()
      })
    })
  })

  describe('Given an unowned game with no art and no summary', () => {
    beforeEach(() => {
      render(
        <GameDetails
          game={buildGame({ name: 'Elden Ring', consoles: ['ps5'] })}
          consoles={consoles}
          onClose={vi.fn()}
        />
      )
    })

    describe('When it is rendered', () => {
      it('Then it should show no image, no owned row and a not owned chip', () => {
        expect(screen.queryByRole('img')).not.toBeInTheDocument()
        expect(screen.queryByRole('list', { name: /Genres/ }))
          .not.toBeInTheDocument()
        expect(screen.queryByText('Time to beat')).not.toBeInTheDocument()
        expect(screen.queryByRole('list', { name: /Owned on/ }))
          .not.toBeInTheDocument()
        expect(screen.getByText('Not owned')).toBeInTheDocument()
      })
    })
  })

  describe('Given a game that has been played', () => {
    describe('When it is rendered', () => {
      it('Then it should say it is played', () => {
        render(
          <GameDetails
            game={buildGame({ played: true, consoles: ['mac'] })}
            consoles={consoles}
            onClose={vi.fn()}
          />
        )

        expect(screen.getByText('Played')).toBeInTheDocument()
      })
    })
  })
})
