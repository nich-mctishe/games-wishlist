import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { buildConsole } from '../../testing/build-console'
import { ConsoleTabs } from './index'

const consoles = [
  buildConsole({ name: 'PlayStation 5', slug: 'ps5' }),
  buildConsole({ name: 'Mac', slug: 'mac' }),
]

describe('Testing <ConsoleTabs consoles:Console[] selectedConsole:string onSelect:Function>', () => {
  describe('Given two consoles with "mac" selected', () => {
    const onSelect = vi.fn()

    beforeEach(() => {
      render(
        <ConsoleTabs
          consoles={consoles}
          selectedConsole="mac"
          onSelect={onSelect}
        />
      )
    })

    describe('When it is rendered', () => {
      it('Then it should offer "All consoles" plus one tab per console', () => {
        expect(screen.getAllByRole('tab').map((tab) => tab.textContent))
          .toEqual(['All consoles', 'PlayStation 5', 'Mac'])
      })

      it('And only the selected console should be marked selected', () => {
        expect(screen.getByRole('tab', { name: 'Mac' }))
          .toHaveAttribute('aria-selected', 'true')
        expect(screen.getByRole('tab', { name: 'PlayStation 5' }))
          .toHaveAttribute('aria-selected', 'false')
      })

      it('And the tab list should be labelled for assistive technology', () => {
        expect(screen.getByRole('tablist', {
          name: 'Filter games by console',
        })).toBeInTheDocument()
      })
    })

    describe('When the "PlayStation 5" tab is clicked', () => {
      it('Then it should report that console\'s slug', async () => {
        await userEvent.click(screen.getByRole('tab', { name: 'PlayStation 5' }))

        expect(onSelect).toHaveBeenCalledWith('ps5')
      })
    })

    describe('When "All consoles" is clicked', () => {
      it('Then it should report "all"', async () => {
        await userEvent.click(screen.getByRole('tab', { name: 'All consoles' }))

        expect(onSelect).toHaveBeenCalledWith('all')
      })
    })

    describe('When the keyboard moves focus to the next tab and activates it', () => {
      it('Then it should be operable without a mouse', async () => {
        screen.getByRole('tab', { name: 'Mac' }).focus()

        await userEvent.keyboard('{ArrowLeft}{Enter}')

        expect(onSelect).toHaveBeenCalledWith('ps5')
      })
    })
  })
})
