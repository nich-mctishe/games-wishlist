import { fireEvent, render } from '@testing-library/react'
import { ConsoleIcon } from './index'

const findImage = (container: HTMLElement) =>
  container.querySelector('img') as HTMLImageElement

// next/image re-assigns src when an onError handler is present, which makes
// the attribute absolute. The path is what matters.
const pathOf = (image: HTMLImageElement) => new URL(image.src).pathname

describe('Testing <ConsoleIcon slug:string size?:number>', () => {
  describe('Given slug="ps5" and no size', () => {
    let container: HTMLElement | null = null

    beforeEach(() => {
      container = render(<ConsoleIcon slug="ps5" />).container
    })

    afterEach(() => {
      container = null
    })

    describe('When it is rendered', () => {
      it('Then it should show that console\'s icon at 28 pixels', () => {
        const image = findImage(container!)

        expect(pathOf(image)).toBe('/consoles/ps5.svg')
        expect(image).toHaveAttribute('width', '28')
      })

      it('And it should be decorative, with an empty alt', () => {
        expect(findImage(container!)).toHaveAttribute('alt', '')
      })
    })

    describe('When the icon fails to load', () => {
      it('Then it should switch to the generic console icon', () => {
        fireEvent.error(findImage(container!))

        expect(pathOf(findImage(container!))).toBe('/consoles/console.svg')
      })
    })
  })

  describe('Given slug="mac" and size=40', () => {
    describe('When it is rendered', () => {
      it('Then it should use the given size', () => {
        const { container } = render(<ConsoleIcon slug="mac" size={40} />)

        expect(findImage(container)).toHaveAttribute('width', '40')
      })
    })
  })

  describe('Given a className from its parent and a size of 32', () => {
    describe('When it is rendered', () => {
      it('Then it should apply the class and size by height, allowing wide logos', () => {
        const { container } = render(
          <ConsoleIcon slug="ps5" size={32} className="MuiTab-icon" />
        )
        const image = findImage(container)

        expect(image).toHaveClass('MuiTab-icon')
        expect(image).toHaveStyle({
          height: '32px',
          maxWidth: '80px',
          objectFit: 'contain',
        })
      })
    })
  })

  describe('Given a base path of "/games-wishlist"', () => {
    beforeEach(() => {
      vi.stubEnv('NEXT_PUBLIC_BASE_PATH', '/games-wishlist')
    })

    afterEach(() => {
      vi.unstubAllEnvs()
    })

    describe('When it is rendered', () => {
      it('Then the icon URL should include the base path', () => {
        const { container } = render(<ConsoleIcon slug="ps4" />)

        expect(pathOf(findImage(container)))
          .toBe('/games-wishlist/consoles/ps4.svg')
      })
    })
  })
})
