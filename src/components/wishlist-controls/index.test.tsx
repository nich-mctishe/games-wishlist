import { render, screen, within } from '@testing-library/react'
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

      it('And hours to beat should offer any length and four bands', () => {
        const select = screen.getByRole('combobox', { name: 'Hours to beat' })

        expect(within(select).getAllByRole('option')
          .map((option) => option.textContent)).toEqual([
          'Any length',
          'Under 10 hours',
          '10 to 25 hours',
          '25 to 50 hours',
          '50 hours or more',
        ])
        expect(screen.queryByText(/no time on IGDB/)).not.toBeInTheDocument()
      })

      it('And the sort should offer the three orders', () => {
        const sortSelect = screen.getByRole('combobox', { name: 'Sort by' })

        expect(within(sortSelect).getAllByRole('option')
          .map((option) => option.textContent))
          .toEqual(['Name (A to Z)', 'Owned first', 'Played first'])
      })
    })

    describe('When the user picks "25 to 50 hours"', () => {
      it('Then it should report that band and keep other options', async () => {
        await userEvent.selectOptions(
          screen.getByRole('combobox', { name: 'Hours to beat' }),
          '25-to-50'
        )

        expect(onChange).toHaveBeenCalledWith({
          ...DEFAULT_VIEW_OPTIONS,
          hoursToBeat: '25-to-50',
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

    describe('When the user picks "Library"', () => {
      it('Then it should report the library view and keep other options', async () => {
        await userEvent.click(screen.getByRole('button', { name: 'Library' }))

        expect(onChange).toHaveBeenCalledWith({
          ...DEFAULT_VIEW_OPTIONS,
          ownership: 'library',
          hoursToBeat: 'any',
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
            hoursToBeat: 'any',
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

  describe('Given the "10-to-25" hours band is chosen', () => {
    beforeEach(() => {
      render(
        <WishlistControls
          options={{ ...DEFAULT_VIEW_OPTIONS, hoursToBeat: '10-to-25' }}
          resultCount={3}
          onChange={vi.fn()}
        />
      )
    })

    describe('When it is rendered', () => {
      it('Then it should show that band and explain games with no time are hidden', () => {
        expect(screen.getByRole('combobox', { name: 'Hours to beat' }))
          .toHaveValue('10-to-25')
        expect(screen.getByText('Games with no time on IGDB are hidden.'))
          .toBeInTheDocument()
      })
    })
  })
})
