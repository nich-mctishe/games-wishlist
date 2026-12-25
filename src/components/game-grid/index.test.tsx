import { render, screen } from '@testing-library/react'
import { buildConsole } from '../../testing/build-console'
import { buildGame } from '../../testing/build-game'
import { GameGrid } from './index'

const consoles = [buildConsole({ slug: 'ps5' })]

describe('Testing <GameGrid games:GameWithArt[] chosenConsole:string consoles:Console[]>', () => {
  describe('Given three games', () => {
    beforeEach(() => {
      render(
        <GameGrid
          games={[
            buildGame({ name: 'One', slug: 'one' }),
            buildGame({ name: 'Two', slug: 'two' }),
            buildGame({ name: 'Three', slug: 'three' }),
          ]}
          chosenConsole="ps5"
          consoles={consoles}
        />
      )
    })

    describe('When it is rendered', () => {
      it('Then it should be a list with one item per game, in order', () => {
        expect(screen.getAllByRole('listitem')).toHaveLength(3)
        expect(screen.getAllByRole('heading').map((heading) => heading.textContent))
          .toEqual(['One', 'Two', 'Three'])
      })

      it('And it should not show the empty message', () => {
        expect(screen.queryByRole('status')).not.toBeInTheDocument()
      })
    })
  })

  describe('Given no games', () => {
    describe('When it is rendered', () => {
      it('Then it should say so politely instead of showing a blank space', () => {
        render(<GameGrid games={[]} chosenConsole="ps5" consoles={consoles} />)

        expect(screen.getByRole('status'))
          .toHaveTextContent('No games match your filters.')
        expect(screen.queryByRole('list')).not.toBeInTheDocument()
      })
    })
  })
})
