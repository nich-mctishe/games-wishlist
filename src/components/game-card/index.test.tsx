import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { buildConsole } from '../../testing/build-console'
import { buildGame } from '../../testing/build-game'
import { GameCard } from './index'

const consoles = [
  buildConsole({ name: 'PlayStation 5', slug: 'ps5', owned: false }),
  buildConsole({ name: 'PlayStation 4', slug: 'ps4', owned: true }),
  buildConsole({ name: 'Mac', slug: 'mac', owned: true }),
]

describe('Testing <GameCard game:GameWithArt consoles:Console[]>', () => {
  describe('Given an unowned, unplayed game with art, on ps5 and ps4', () => {
    beforeEach(() => {
      render(
        <GameCard
          game={{
            ...buildGame({ name: 'Stray', consoles: ['ps5', 'ps4'] }),
            artUrl: '/art/stray.jpg',
          }}
          consoles={consoles}
          onSelect={vi.fn()}
        />
      )
    })

    describe('When it is rendered', () => {
      it('Then the title should be a heading', () => {
        expect(screen.getByRole('heading', { name: 'Stray' }))
          .toBeInTheDocument()
      })

      it('And it should show the cover art with a descriptive alt', () => {
        expect(screen.getByAltText('Cover art for Stray'))
          .toHaveAttribute('src', '/art/stray.jpg')
      })

      it('And it should say in words that it is not owned and not played', () => {
        expect(screen.getByText('Not owned')).toBeInTheDocument()
        expect(screen.getByText('Not played')).toBeInTheDocument()
      })

      it('And it should show a logo pill for each console it is on', () => {
        expect(screen.getByRole('img', { name: 'PlayStation 5 (wishlist)' }))
          .toBeInTheDocument()
        expect(screen.getByRole('img', {
          name: 'PlayStation 4: you have the console, not this game',
        })).toBeInTheDocument()
      })

      it('And it should not spell the consoles out as a sentence', () => {
        expect(screen.queryByText(/Also on|Available on|Owned on/))
          .not.toBeInTheDocument()
      })
    })
  })

  describe('Given an owned and played game owned on Mac, without art', () => {
    beforeEach(() => {
      render(
        <GameCard
          game={buildGame({
            name: 'Alien Isolation',
            consoles: ['mac', 'ps5'],
            owned: true,
            ownedOn: ['mac'],
            played: true,
          })}
          consoles={consoles}
          onSelect={vi.fn()}
        />
      )
    })

    describe('When it is rendered', () => {
      it('Then it should show a labelled placeholder instead of a broken image', () => {
        expect(screen.getByRole('img', {
          name: 'No cover art for Alien Isolation',
        })).toBeInTheDocument()
        expect(screen.queryByAltText(/Cover art for/)).not.toBeInTheDocument()
      })

      it('And it should say it is owned and played', () => {
        expect(screen.getByText('Owned')).toBeInTheDocument()
        expect(screen.getByText('Played')).toBeInTheDocument()
      })

      it('And its pill should say where the game is owned', () => {
        expect(screen.getByRole('img', { name: 'Mac: you own this game here' }))
          .toBeInTheDocument()
      })
    })
  })

  describe('Given a game card for "Stray"', () => {
    const onSelect = vi.fn()

    beforeEach(() => {
      render(
        <GameCard
          game={buildGame({ name: 'Stray', slug: 'stray' })}
          consoles={consoles}
          onSelect={onSelect}
        />
      )
    })

    describe('When the title button is clicked', () => {
      it('Then it should report the slug so the details can open', async () => {
        await userEvent.click(screen.getByRole('button', { name: 'Stray' }))

        expect(onSelect).toHaveBeenCalledWith('stray')
      })
    })

    describe('When it is rendered', () => {
      it('Then the button must not be positioned, so its click area spans the card', () => {
        // ButtonBase defaults to position: relative, which confines the
        // stretched ::after to the title and makes only the title clickable.
        expect(screen.getByRole('button', { name: 'Stray' }))
          .toHaveStyle({ position: 'static' })
      })
    })

    describe('When it is rendered', () => {
      it('Then the button should announce that it opens a dialog', () => {
        expect(screen.getByRole('button', { name: 'Stray' }))
          .toHaveAttribute('aria-haspopup', 'dialog')
      })
    })
  })

  describe('Given a game with a normal pace of 13 hours', () => {
    describe('When it is rendered', () => {
      it('Then it should show how long it takes to beat', () => {
        render(
          <GameCard
            game={{
              ...buildGame({ name: 'Stray' }),
              timeToBeat: { quickRunHours: 10, normalPaceHours: 13 },
            }}
            consoles={consoles}
            onSelect={vi.fn()}
          />
        )

        expect(screen.getByText('About 13 h to beat')).toBeInTheDocument()
      })
    })
  })

  describe('Given a game with no time to beat', () => {
    describe('When it is rendered', () => {
      it('Then it should show no duration at all', () => {
        render(
          <GameCard
            game={buildGame({ name: 'Cities' })}
            consoles={consoles}
            onSelect={vi.fn()}
          />
        )

        expect(screen.queryByText(/to beat/)).not.toBeInTheDocument()
      })
    })
  })
})
