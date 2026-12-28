import { createTheme } from '@mui/material/styles'
import { render, screen, within } from '@testing-library/react'
import { buildConsole } from '../../testing/build-console'
import { buildGame } from '../../testing/build-game'
import { ConsoleLogoPills } from './index'

const { palette } = createTheme()
const consoles = [
  buildConsole({ name: 'PlayStation 5', slug: 'ps5', owned: false }),
  buildConsole({ name: 'PlayStation 4', slug: 'ps4', owned: true }),
  buildConsole({ name: 'Mac', slug: 'mac', owned: true }),
]

describe('Testing <ConsoleLogoPills game:Game consoles:Console[]>', () => {
  describe('Given a game on ps5, ps4 and mac, owned on the Mac', () => {
    beforeEach(() => {
      render(
        <ConsoleLogoPills
          game={buildGame({
            name: 'Stray',
            consoles: ['mac', 'ps4', 'ps5'],
            owned: true,
            ownedOn: ['mac'],
          })}
          consoles={consoles}
        />
      )
    })

    describe('When it is rendered', () => {
      it('Then it should be one labelled group with a pill per console', () => {
        expect(screen.getByRole('group', { name: 'Available on, for Stray' }))
          .toBeInTheDocument()
        expect(screen.getAllByRole('img')).toHaveLength(3)
      })

      it('And the pills should follow the console list order, not the game\'s', () => {
        expect(screen.getAllByRole('img').map((pill) =>
          pill.getAttribute('aria-label'))).toEqual([
          'PlayStation 5 (wishlist)',
          'PlayStation 4: you have the console, not this game',
          'Mac: you own this game here',
        ])
      })

      it('And each pill should carry its name as a tooltip too', () => {
        expect(screen.getByRole('img', { name: 'PlayStation 5 (wishlist)' }))
          .toHaveAttribute('title', 'PlayStation 5 (wishlist)')
        expect(screen.getByRole('img', { name: 'Mac: you own this game here' }))
          .toHaveAttribute('title', 'Mac: you own this game here')
      })

      it('And only the console where the game is owned should carry a tick', () => {
        expect(screen.getAllByTestId('CheckCircleIcon')).toHaveLength(1)
        expect(within(screen.getByRole('img', {
          name: 'Mac: you own this game here',
        })).getByTestId('CheckCircleIcon')).toBeInTheDocument()
      })

      it('And the border should be blue for a wishlist console and green for an owned one', () => {
        expect(screen.getByRole('img', { name: 'PlayStation 5 (wishlist)' }))
          .toHaveStyle({ borderColor: palette.primary.main })
        expect(screen.getByRole('img', {
          name: 'PlayStation 4: you have the console, not this game',
        })).toHaveStyle({ borderColor: palette.success.main })
      })
    })
  })

  describe('Given a game that is not owned', () => {
    describe('When it is rendered', () => {
      it('Then no pill should say the game is owned there', () => {
        render(
          <ConsoleLogoPills
            game={buildGame({ name: 'Elden Ring', consoles: ['ps5'] })}
            consoles={consoles}
          />
        )

        expect(screen.getByRole('img', { name: 'PlayStation 5 (wishlist)' }))
          .toBeInTheDocument()
        expect(screen.queryByRole('img', { name: /you own this game here/ }))
          .not.toBeInTheDocument()
        expect(screen.queryByTestId('CheckCircleIcon'))
          .not.toBeInTheDocument()
      })
    })
  })
})
