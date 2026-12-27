import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DEFAULT_VIEW_OPTIONS } from '../../lib/view/default-view-options'
import { buildConsole } from '../../testing/build-console'
import { FilterSidebar } from './index'

const consoles = [
  buildConsole({ name: 'PlayStation 5', slug: 'ps5', owned: false }),
  buildConsole({ name: 'Mac', slug: 'mac', owned: true }),
]

describe('Testing <FilterSidebar consoles options resultCount onChange>', () => {
  describe('Given the default options and 12 results on a wide screen', () => {
    const onChange = vi.fn()

    beforeEach(() => {
      render(
        <FilterSidebar
          consoles={consoles}
          options={DEFAULT_VIEW_OPTIONS}
          resultCount={12}
          onChange={onChange}
        />
      )
    })

    describe('When it is rendered', () => {
      it('Then it should be a labelled region with search, consoles and controls', () => {
        expect(screen.getByRole('complementary', { name: 'Filters' }))
          .toBeInTheDocument()
        expect(screen.getByRole('searchbox', { name: 'Search games' }))
          .toBeInTheDocument()
        expect(screen.getByRole('tablist')).toBeInTheDocument()
        expect(screen.getByRole('group', { name: 'Show games' }))
          .toBeInTheDocument()
      })
    })

    describe('When the user types in the search box', () => {
      it('Then it should report the term and keep the other options', async () => {
        await userEvent.type(screen.getByRole('searchbox'), 'z')

        expect(onChange).toHaveBeenCalledWith({
          ...DEFAULT_VIEW_OPTIONS,
          searchTerm: 'z',
        })
      })
    })

    describe('When a console tab is chosen', () => {
      it('Then it should report that console', async () => {
        await userEvent.click(screen.getByRole('tab', { name: /^Mac/ }))

        expect(onChange).toHaveBeenCalledWith({
          ...DEFAULT_VIEW_OPTIONS,
          console: 'mac',
        })
      })
    })
  })

  // The Filters button and "Show N games" are only visible below the md
  // breakpoint. jsdom is 1024px wide, so they are looked up as hidden here.
  describe('Given the phone controls with the default options and 12 results', () => {
    beforeEach(() => {
      render(
        <FilterSidebar
          consoles={consoles}
          options={DEFAULT_VIEW_OPTIONS}
          resultCount={12}
          onChange={vi.fn()}
        />
      )
    })

    describe('When it is rendered', () => {
      it('Then the Filters button should start collapsed', () => {
        expect(screen.getByLabelText('Filters', { selector: 'button' }))
          .toHaveAttribute('aria-expanded', 'false')
      })
    })

    describe('When the Filters button is pressed and then "Show 12 games"', () => {
      it('Then it should expand and collapse again', async () => {
        const toggle = screen.getByLabelText('Filters', { selector: 'button' })

        await userEvent.click(toggle)

        expect(toggle).toHaveAttribute('aria-expanded', 'true')

        await userEvent.click(screen.getByText('Show 12 games'))

        expect(toggle).toHaveAttribute('aria-expanded', 'false')
      })
    })
  })

  describe('Given a console and the library chosen, with one result', () => {
    describe('When it is rendered', () => {
      it('Then the Filters button should show two active filters', () => {
        render(
          <FilterSidebar
            consoles={consoles}
            options={{
              ...DEFAULT_VIEW_OPTIONS,
              console: 'mac',
              ownership: 'library',
            }}
            resultCount={1}
            onChange={vi.fn()}
          />
        )

        expect(screen.getByLabelText('Filters (2 active)', { selector: 'button' })).toBeInTheDocument()
        expect(screen.getByText('Show 1 game')).toBeInTheDocument()
      })
    })
  })
})
