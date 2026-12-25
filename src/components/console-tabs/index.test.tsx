import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { buildConsole } from '../../testing/build-console'
import { stubMatchMedia } from '../../testing/stub-match-media'
import { ConsoleTabs } from './index'

const consoles = [
  buildConsole({ name: 'PlayStation 5', slug: 'ps5', owned: false }),
  buildConsole({ name: 'Mac', slug: 'mac', owned: true }),
]

describe('Testing <ConsoleTabs consoles:Console[] selectedConsole:string onSelect:Function>', () => {
  describe('Given two consoles with "mac" selected on a phone', () => {
    const onSelect = vi.fn()
    let restoreMatchMedia: (() => void) | null = null

    beforeEach(() => {
      restoreMatchMedia = stubMatchMedia(false)
      render(
        <ConsoleTabs
          consoles={consoles}
          selectedConsole="mac"
          onSelect={onSelect}
        />
      )
    })

    afterEach(() => {
      restoreMatchMedia?.()
      restoreMatchMedia = null
    })

    describe('When it is rendered', () => {
      it('Then it should offer "All consoles" plus one tab per console', () => {
        expect(screen.getAllByRole('tab').map((tab) => tab.textContent))
          .toEqual(['All consoles', 'PlayStation 5Wishlist', 'MacOwned'])
      })

      it('And only the selected console should be marked selected', () => {
        expect(screen.getByRole('tab', { name: 'Mac Owned' }))
          .toHaveAttribute('aria-selected', 'true')
        expect(screen.getByRole('tab', { name: 'PlayStation 5 Wishlist' }))
          .toHaveAttribute('aria-selected', 'false')
      })

      it('And each console should say whether it is owned or on the wishlist', () => {
        expect(screen.getByRole('tab', { name: 'Mac Owned' })).toBeInTheDocument()
        expect(screen.getByRole('tab', { name: 'PlayStation 5 Wishlist' }))
          .toBeInTheDocument()
      })

      it('And the tab list should be labelled for assistive technology', () => {
        expect(screen.getByRole('tablist', {
          name: 'Filter games by console',
        })).toBeInTheDocument()
      })
    })

    describe('When it is rendered on a narrow screen', () => {
      it('Then every tab should stay on screen with no scroll arrows', () => {
        expect(document.querySelector('.MuiTabs-scrollButtons')).toBeNull()
        expect(document.querySelector('.MuiTabs-scrollable')).toBeNull()
      })
    })

    describe('When the tab list is inspected', () => {
      it('Then it should be marked horizontal', () => {
        expect(screen.getByRole('tablist'))
          .not.toHaveAttribute('aria-orientation', 'vertical')
      })
    })

    describe('When the "PlayStation 5" tab is clicked', () => {
      it('Then it should report that console\'s slug', async () => {
        await userEvent.click(screen.getByRole('tab', { name: 'PlayStation 5 Wishlist' }))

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
        screen.getByRole('tab', { name: 'Mac Owned' }).focus()

        await userEvent.keyboard('{ArrowLeft}{Enter}')

        expect(onSelect).toHaveBeenCalledWith('ps5')
      })
    })
  })

  describe('Given a wide screen where the consoles are a sidebar', () => {
    const onSelect = vi.fn()
    let restoreMatchMedia: (() => void) | null = null

    beforeEach(() => {
      restoreMatchMedia = stubMatchMedia(true)
      render(
        <ConsoleTabs
          consoles={consoles}
          selectedConsole="mac"
          onSelect={onSelect}
        />
      )
    })

    afterEach(() => {
      restoreMatchMedia?.()
      restoreMatchMedia = null
    })

    describe('When it is rendered', () => {
      it('Then the tab list should be vertical', () => {
        expect(screen.getByRole('tablist'))
          .toHaveAttribute('aria-orientation', 'vertical')
      })
    })

    describe('When the keyboard moves up and activates', () => {
      it('Then the up arrow should select the previous console', async () => {
        screen.getByRole('tab', { name: 'Mac Owned' }).focus()

        await userEvent.keyboard('{ArrowUp}{Enter}')

        expect(onSelect).toHaveBeenCalledWith('ps5')
      })
    })
  })
})
