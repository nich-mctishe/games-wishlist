import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { GameSearchField } from './index'

describe('Testing <GameSearchField value:string onChange:Function>', () => {
  describe('Given the search term "zelda"', () => {
    const onChange = vi.fn()

    beforeEach(() => {
      render(<GameSearchField value="zelda" onChange={onChange} />)
    })

    describe('When it is rendered', () => {
      it('Then it should be a labelled search box showing the term', () => {
        expect(screen.getByRole('searchbox', { name: 'Search games' }))
          .toHaveValue('zelda')
      })
    })

    describe('When the user types another letter', () => {
      it('Then it should report the new search term', async () => {
        await userEvent.type(screen.getByRole('searchbox'), 's')

        expect(onChange).toHaveBeenCalledWith('zeldas')
      })
    })
  })
})
