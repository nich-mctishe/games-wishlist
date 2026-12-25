import {
  createTemporaryDirectory,
  removeTemporaryDirectory,
} from '../testing/create-temporary-directory'
import { validWishlistYaml } from '../testing/valid-wishlist-yaml'
import { writeProjectFiles } from '../testing/write-project-files'
import { runValidateWishlist } from './run-validate-wishlist'

describe('Testing runValidateWishlist environment workingDirectory log', () => {
  describe('Given a project with a valid wishlist and no art files yet', () => {
    let directory: string | null = null
    const log = vi.fn()

    beforeEach(async () => {
      directory = await createTemporaryDirectory()
      await writeProjectFiles(directory, {
        'config/wishlist.yaml': validWishlistYaml,
      })
    })

    afterEach(async () => {
      await removeTemporaryDirectory(directory!)
      directory = null
    })

    describe('When the wishlist is validated', () => {
      it('Then it should exit 0 and say how much it checked', async () => {
        await expect(runValidateWishlist({}, directory!, log))
          .resolves.toBe(0)
        expect(log).toHaveBeenCalledWith(
          'Wishlist is valid: 2 games across 2 consoles'
        )
      })
    })
  })

  describe('Given a wishlist with a duplicate slug', () => {
    let directory: string | null = null
    const log = vi.fn()

    beforeEach(async () => {
      directory = await createTemporaryDirectory()
      await writeProjectFiles(directory, {
        'config/wishlist.yaml': validWishlistYaml.replace('slug: alien', 'slug: stray'),
      })
    })

    afterEach(async () => {
      await removeTemporaryDirectory(directory!)
      directory = null
    })

    describe('When the wishlist is validated', () => {
      it('Then it should exit 1 and list the problem with its path', async () => {
        await expect(runValidateWishlist({}, directory!, log))
          .resolves.toBe(1)
        expect(log.mock.calls[0][0]).toContain('games[1].slug')
        expect(log.mock.calls[0][0]).toContain('[duplicate-slug]')
      })
    })
  })

  describe('Given a project with no wishlist file', () => {
    let directory: string | null = null
    const log = vi.fn()

    beforeEach(async () => {
      directory = await createTemporaryDirectory()
    })

    afterEach(async () => {
      await removeTemporaryDirectory(directory!)
      directory = null
    })

    describe('When the wishlist is validated', () => {
      it('Then it should exit 1 with a readable message', async () => {
        await expect(runValidateWishlist({}, directory!, log))
          .resolves.toBe(1)
        expect(log.mock.calls[0][0])
          .toContain('Could not validate the wishlist data')
      })
    })
  })

  describe('Given a valid wishlist but a corrupt art manifest', () => {
    let directory: string | null = null
    const log = vi.fn()

    beforeEach(async () => {
      directory = await createTemporaryDirectory()
      await writeProjectFiles(directory, {
        'config/wishlist.yaml': validWishlistYaml,
        'config/art-manifest.json': '{ broken',
      })
    })

    afterEach(async () => {
      await removeTemporaryDirectory(directory!)
      directory = null
    })

    describe('When the wishlist is validated', () => {
      it('Then it should exit 1 so CI catches the bad file', async () => {
        await expect(runValidateWishlist({}, directory!, log))
          .resolves.toBe(1)
      })
    })
  })
})
