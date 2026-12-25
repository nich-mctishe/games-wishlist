import { buildGame } from '../../testing/build-game'
import { findUnknownSlugs } from './find-unknown-slugs'

describe('Testing findUnknownSlugs slugs:string[] games:Game[]', () => {
  describe('Given slugs "stray" and "ghost" and a wishlist containing only "stray"', () => {
    describe('When unknown slugs are found', () => {
      it('Then only "ghost" should be returned', () => {
        expect(findUnknownSlugs(
          ['stray', 'ghost'],
          [buildGame({ slug: 'stray' })]
        )).toEqual(['ghost'])
      })
    })
  })
})
