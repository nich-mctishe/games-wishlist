import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import {
  createTemporaryDirectory,
  removeTemporaryDirectory,
} from '../testing/create-temporary-directory'
import { loadWishlistWithArt } from './load-wishlist-with-art'
import type { WishlistWithArt } from './load-wishlist-with-art'

describe('Testing loadWishlistWithArt environment:Environment workingDirectory:string basePath:string', () => {
  describe('Given a project with two games, art for one, and base path "/site"', () => {
    let directory: string | null = null
    let result: WishlistWithArt | null = null

    beforeEach(async () => {
      directory = await createTemporaryDirectory()
      await mkdir(path.join(directory, 'config'))
      await writeFile(path.join(directory, 'config', 'wishlist.yaml'), [
        'consoles:',
        '  - { name: Mac, slug: mac, owned: true }',
        'games:',
        '  - { name: Alien, slug: alien, consoles: [mac], owned: false,',
        '      played: false }',
        '  - { name: Stray, slug: stray, consoles: [mac], owned: false,',
        '      played: false }',
      ].join('\n'))
      await writeFile(
        path.join(directory, 'config', 'art-manifest.json'),
        JSON.stringify({
          stray: {
            igdbId: 1,
            igdbName: 'Stray',
            imageId: 'co1',
            matchKind: 'exact',
          },
        })
      )
    })

    afterEach(async () => {
      await removeTemporaryDirectory(directory!)
      directory = null
      result = null
    })

    describe('When the wishlist is loaded with its art', () => {
      beforeEach(async () => {
        result = await loadWishlistWithArt({}, directory!, '/site')
      })

      it('Then it should return the consoles', () => {
        expect(result!.consoles.map(({ slug }) => slug)).toEqual(['mac'])
      })

      it('And only the game with art should have an art URL', () => {
        expect(result!.games.map(({ artUrl }) => artUrl))
          .toEqual([undefined, '/site/art/stray.jpg'])
      })
    })

    describe('When no base path is configured', () => {
      it('Then art URLs should start at the site root', async () => {
        const loaded = await loadWishlistWithArt({}, directory!, '')

        expect(loaded.games[1].artUrl).toBe('/art/stray.jpg')
      })
    })
  })
})
