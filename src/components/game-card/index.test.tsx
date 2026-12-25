import { render, screen, within } from '@testing-library/react'
import { buildConsole } from '../../testing/build-console'
import { buildGame } from '../../testing/build-game'
import { GameCard } from './index'

const consoles = [
  buildConsole({ name: 'PlayStation 5', slug: 'ps5' }),
  buildConsole({ name: 'PlayStation 4', slug: 'ps4' }),
  buildConsole({ name: 'Mac', slug: 'mac' }),
]

describe('Testing <GameCard game:GameWithArt chosenConsole:string consoles:Console[]>', () => {
  describe('Given an unowned, unplayed game with art, on ps5 and ps4, viewed under ps5', () => {
    beforeEach(() => {
      render(
        <GameCard
          game={{
            ...buildGame({ name: 'Stray', consoles: ['ps5', 'ps4'] }),
            artUrl: '/art/stray.jpg',
          }}
          chosenConsole="ps5"
          consoles={consoles}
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

      it('And it should list the other consoles', () => {
        expect(screen.getByText('Also on: PlayStation 4')).toBeInTheDocument()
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
          chosenConsole="all"
          consoles={consoles}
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

      it('And it should say where it is owned', () => {
        expect(screen.getByText('Owned on: Mac')).toBeInTheDocument()
      })
    })
  })

  describe('Given an unowned game available only on the viewed console', () => {
    describe('When it is rendered', () => {
      it('Then it should add no availability line', () => {
        render(
          <GameCard
            game={buildGame({ name: 'Solo', consoles: ['ps5'] })}
            chosenConsole="ps5"
            consoles={consoles}
          />
        )

        const card = screen.getByRole('article')

        expect(within(card).queryByText(/Also on|Available on|Owned on/))
          .not.toBeInTheDocument()
      })
    })
  })
})
