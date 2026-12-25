import { withBasePath } from './with-base-path'

describe('Testing withBasePath assetPath:string basePath:string', () => {
  describe('Given the base path "/games-wishlist"', () => {
    describe('When "/art/stray.jpg" is prefixed', () => {
      it('Then it should include the base path', () => {
        expect(withBasePath('/art/stray.jpg', '/games-wishlist'))
          .toBe('/games-wishlist/art/stray.jpg')
      })
    })
  })

  describe('Given an empty base path', () => {
    describe('When "/art/stray.jpg" is prefixed', () => {
      it('Then it should be unchanged', () => {
        expect(withBasePath('/art/stray.jpg', '')).toBe('/art/stray.jpg')
      })
    })
  })
})
