import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DEFAULT_VIEW_OPTIONS } from '../../lib/view/default-view-options'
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
        expect(screen.getByRole('combobox', { name: 'Sort by' }))
          .toBeInTheDocument()
        expect(screen.getByRole('group', { name: 'Show games' }))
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

    describe('When the user picks "Library"', () => {
      it('Then it should report the library view and keep other options', async () => {
        await userEvent.click(screen.getByRole('button', { name: 'Library' }))

        expect(onChange).toHaveBeenCalledWith({
          ...DEFAULT_VIEW_OPTIONS,
          ownership: 'library',
        })
      })
    })
  })

  describe('Given options with a search, the library view and exactly one result', () => {
    beforeEach(() => {
      render(
        <WishlistControls
          options={{
            console: 'all',
            searchTerm: 'zelda',
            ownership: 'library',
            game: '',
            sortBy: 'owned',
          }}
          resultCount={1}
          onChange={vi.fn()}
        />
      )
    })

    describe('When it is rendered', () => {
      it('Then the controls should reflect those options', () => {
        expect(screen.getByRole('button', { name: 'Library' }))
          .toHaveAttribute('aria-pressed', 'true')
        expect(screen.getByRole('combobox', { name: 'Sort by' }))
          .toHaveValue('owned')
      })

      it('And the count should be singular', () => {
        expect(screen.getByText('1 game')).toBeInTheDocument()
      })
    })
  })
})
