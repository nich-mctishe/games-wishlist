import { visuallyHidden } from './visually-hidden'

describe('Testing visuallyHidden', () => {
  describe('Given the style is applied to an element', () => {
    describe('When it is inspected', () => {
      it('Then it should take up no space and be clipped from view', () => {
        expect(visuallyHidden).toMatchObject({
          position: 'absolute',
          width: '1px',
          height: '1px',
          overflow: 'hidden',
        })
      })
    })
  })
})
