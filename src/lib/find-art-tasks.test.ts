import type { ArtManifest } from '../types/art-manifest'
import type { ArtTask } from '../types/art-task'
import { buildGame } from '../testing/build-game'
import { findArtTasks } from './find-art-tasks'

const entry = {
  igdbId: 1,
  igdbName: 'x',
  imageId: 'y',
  matchKind: 'exact' as const,
}

describe('Testing findArtTasks games manifest existingFileNames refreshSlugs', () => {
  describe('Given four games: new, cached, file-missing and refresh-requested', () => {
    const games = [
      buildGame({ slug: 'new-game' }),
      buildGame({ slug: 'cached' }),
      buildGame({ slug: 'file-missing' }),
      buildGame({ slug: 'refreshed' }),
    ]
    const manifest: ArtManifest = {
      cached: entry,
      'file-missing': entry,
      refreshed: entry,
    }
    let tasks: ArtTask[] | null = null

    describe('When the tasks are found', () => {
      beforeEach(() => {
        tasks = findArtTasks(
          games,
          manifest,
          ['cached.jpg', 'refreshed.jpg'],
          ['refreshed']
        )
      })

      afterEach(() => {
        tasks = null
      })

      it('Then the new and refreshed games must be resolved again', () => {
        expect(tasks!.filter(({ action }) => action === 'resolve')
          .map(({ game }) => game.slug)).toEqual(['new-game', 'refreshed'])
      })

      it('And the file-missing game only needs a re-download', () => {
        expect(tasks!.filter(({ action }) => action === 'download-only')
          .map(({ game }) => game.slug)).toEqual(['file-missing'])
      })

      it('And the cached game needs nothing', () => {
        expect(tasks!.map(({ game }) => game.slug)).not.toContain('cached')
      })
    })
  })

  describe('Given no games', () => {
    describe('When the tasks are found', () => {
      it('Then there is nothing to do', () => {
        expect(findArtTasks([], {}, [], [])).toEqual([])
      })
    })
  })
})
