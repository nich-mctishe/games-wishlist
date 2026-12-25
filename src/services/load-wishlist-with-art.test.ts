import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import {
  createTemporaryDirectory,
  removeTemporaryDirectory,
} from '../testing/create-temporary-directory'
import { loadWishlistWithArt } from './load-wishlist-with-art'
import type { WishlistWithArt } from './load-wishlist-with-art'

describe('Testing loadWishlistWithArt environment:Environment workingDirectory:string', () => {
  describe('Given a project with two games, art for one', () => {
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
        result = await loadWishlistWithArt({}, directory!)
      })

      it('Then it should return the consoles', () => {
        expect(result!.consoles.map(({ slug }) => slug)).toEqual(['mac'])
      })

      it('And only the game with art should link to its IGDB cover', () => {
        expect(result!.games.map(({ artUrl }) => artUrl)).toEqual([
          undefined,
          'https://images.igdb.com/igdb/image/upload/t_cover_big/co1.jpg',
        ])
      })
    })
  })
})
