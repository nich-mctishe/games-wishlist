import { InvalidWishlistError } from '../lib/validation/invalid-wishlist-error'
import { loadWishlist } from './load-wishlist'

const validYaml = [
  'consoles:',
  '  - { name: Mac, slug: mac, owned: true }',
  'games:',
  '  - { name: Alien, slug: alien, consoles: [mac], owned: true,',
  '      ownedOn: [mac], played: false }',
].join('\n')

describe('Testing loadWishlist wishlistFile:string readFile:TextFileReader', () => {
  describe('Given a reader that returns a consistent wishlist', () => {
    const readFile = vi.fn().mockResolvedValue(validYaml)

    describe('When the wishlist is loaded', () => {
      it('Then it should read the requested file and return the data', async () => {
        const wishlist = await loadWishlist('/some/wishlist.yaml', readFile)

        expect(readFile).toHaveBeenCalledWith('/some/wishlist.yaml')
        expect(wishlist.games[0].slug).toBe('alien')
      })
    })
  })

  describe('Given YAML that parses but breaks a cross-reference rule', () => {
    const readFile = vi.fn().mockResolvedValue(
      validYaml.replace('ownedOn: [mac]', 'ownedOn: [ps5]')
    )

    describe('When the wishlist is loaded', () => {
      it('Then it should reject with the rule violations', async () => {
        const error = await loadWishlist('x', readFile).catch((caught) => caught)

        expect(error).toBeInstanceOf(InvalidWishlistError)
        expect(error.issues.map(({ code }: { code: string }) => code))
          .toContain('unknown-console')
      })
    })
  })

  describe('Given a reader that fails', () => {
    const readFile = vi.fn().mockRejectedValue(new Error('disk on fire'))

    describe('When the wishlist is loaded', () => {
      it('Then the original error should surface', async () => {
        await expect(loadWishlist('x', readFile)).rejects.toThrow('disk on fire')
      })
    })
  })
})
