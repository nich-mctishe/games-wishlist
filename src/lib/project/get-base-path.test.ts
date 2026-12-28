import { getBasePath } from './get-base-path'

describe('Testing getBasePath', () => {
  describe('Given NEXT_PUBLIC_BASE_PATH is "/games-wishlist"', () => {
    beforeEach(() => {
      vi.stubEnv('NEXT_PUBLIC_BASE_PATH', '/games-wishlist')
    })

    afterEach(() => {
      vi.unstubAllEnvs()
    })

    describe('When the base path is read', () => {
      it('Then it should return that path', () => {
        expect(getBasePath()).toBe('/games-wishlist')
      })
    })
  })

  describe('Given NEXT_PUBLIC_BASE_PATH is not set', () => {
    beforeEach(() => {
      vi.stubEnv('NEXT_PUBLIC_BASE_PATH', undefined as unknown as string)
    })

    afterEach(() => {
      vi.unstubAllEnvs()
    })

    describe('When the base path is read', () => {
      it('Then it should be empty, meaning the site root', () => {
        expect(getBasePath()).toBe('')
      })
    })
  })
})
