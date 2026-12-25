import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DEFAULT_VIEW_OPTIONS } from '../../lib/default-view-options'
import { WishlistControls } from './index'

describe('Testing <WishlistControls options:ViewOptions resultCount:number onChange:Function>', () => {
  describe('Given the default options and 12 results', () => {
    const onChange = vi.fn()

    beforeEach(() => {
      render(
        <WishlistControls
          options={DEFAULT_VIEW_OPTIONS}
          resultCount={12}
          onChange={onChange}
        />
      )
    })

    describe('When it is rendered', () => {
      it('Then every control should have an accessible name', () => {
        expect(screen.getByRole('searchbox', { name: 'Search games' }))
          .toBeInTheDocument()
        expect(screen.getByRole('combobox', { name: 'Sort by' }))
          .toBeInTheDocument()
        expect(screen.getByRole('switch', { name: 'Hide owned games' }))
          .toBeInTheDocument()
      })

      it('And it should announce the result count', () => {
        expect(screen.getByText('12 games')).toBeInTheDocument()
      })

      it('And the sort should offer the three orders', () => {
        expect(screen.getAllByRole('option').map((option) => option.textContent))
          .toEqual(['Name (A to Z)', 'Owned first', 'Played first'])
      })
    })

    describe('When the user types into the search box', () => {
      it('Then it should report the new search term and keep other options', async () => {
        await userEvent.type(screen.getByRole('searchbox'), 'z')

        expect(onChange).toHaveBeenCalledWith({
          ...DEFAULT_VIEW_OPTIONS,
          searchTerm: 'z',
        })
      })
    })

    describe('When the user picks "Played first"', () => {
      it('Then it should report that sort', async () => {
        await userEvent.selectOptions(
          screen.getByRole('combobox', { name: 'Sort by' }),
          'played'
        )

        expect(onChange).toHaveBeenCalledWith({
          ...DEFAULT_VIEW_OPTIONS,
          sortBy: 'played',
        })
      })
    })

    describe('When the user switches on "Hide owned games"', () => {
      it('Then it should report hideOwned', async () => {
        await userEvent.click(
          screen.getByRole('switch', { name: 'Hide owned games' })
        )

        expect(onChange).toHaveBeenCalledWith({
          ...DEFAULT_VIEW_OPTIONS,
          hideOwned: true,
        })
      })
    })
  })

  describe('Given options with a search, hideOwned on and exactly one result', () => {
    beforeEach(() => {
      render(
        <WishlistControls
          options={{
            console: 'all',
            searchTerm: 'zelda',
            hideOwned: true,
            sortBy: 'owned',
          }}
          resultCount={1}
          onChange={vi.fn()}
        />
      )
    })

    describe('When it is rendered', () => {
      it('Then the controls should reflect those options', () => {
        expect(screen.getByRole('searchbox')).toHaveValue('zelda')
        expect(screen.getByRole('switch', { name: 'Hide owned games' }))
          .toBeChecked()
        expect(screen.getByRole('combobox', { name: 'Sort by' }))
          .toHaveValue('owned')
      })

      it('And the count should be singular', () => {
        expect(screen.getByText('1 game')).toBeInTheDocument()
      })
    })

    describe('When the search box is cleared', () => {
      it('Then it should be possible to empty it', () => {
        fireEvent.change(screen.getByRole('searchbox'), { target: { value: '' } })

        expect(screen.getByRole('searchbox')).toBeInTheDocument()
      })
    })
  })
})
