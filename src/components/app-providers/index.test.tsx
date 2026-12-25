import { render, screen } from '@testing-library/react'
import { AppProviders } from './index'

describe('Testing <AppProviders children:ReactNode>', () => {
  describe('Given a child paragraph', () => {
    describe('When it is rendered inside the providers', () => {
      it('Then the child should still be shown', () => {
        render(
          <AppProviders>
            <p>inside the theme</p>
          </AppProviders>
        )

        expect(screen.getByText('inside the theme')).toBeInTheDocument()
      })
    })
  })
})
