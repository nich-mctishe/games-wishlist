import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { OwnershipFilterToggle } from './index'

describe('Testing <OwnershipFilterToggle value:OwnershipFilter onChange:Function>', () => {
  describe('Given "wishlist" is selected', () => {
    const onChange = vi.fn()

    beforeEach(() => {
      render(<OwnershipFilterToggle value="wishlist" onChange={onChange} />)
    })

    afterEach(() => {
      onChange.mockClear()
    })

    describe('When it is rendered', () => {
      it('Then it should offer All, Wishlist and Library in a labelled group', () => {
        expect(screen.getByRole('group', { name: 'Show games' }))
          .toBeInTheDocument()
        expect(screen.getAllByRole('button').map((button) => button.textContent))
          .toEqual(['All', 'Wishlist', 'Library'])
      })

      it('And only the chosen one should be pressed', () => {
        expect(screen.getByRole('button', { name: 'Wishlist' }))
          .toHaveAttribute('aria-pressed', 'true')
        expect(screen.getByRole('button', { name: 'Library' }))
          .toHaveAttribute('aria-pressed', 'false')
      })
    })

    describe('When "Library" is clicked', () => {
      it('Then it should report library', async () => {
        await userEvent.click(screen.getByRole('button', { name: 'Library' }))

        expect(onChange).toHaveBeenCalledWith('library')
      })
    })

    describe('When the already selected "Wishlist" is clicked again', () => {
      it('Then it should keep the view and report nothing', async () => {
        await userEvent.click(screen.getByRole('button', { name: 'Wishlist' }))

        expect(onChange).not.toHaveBeenCalled()
      })
    })
  })
})
