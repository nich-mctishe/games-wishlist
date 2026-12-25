import path from 'node:path'
import type { ProjectPaths } from '../types/project-paths'
import { resolveProjectPaths } from './resolve-project-paths'

describe('Testing resolveProjectPaths environment:Environment workingDirectory:string', () => {
  describe('Given an empty environment and working directory /project', () => {
    let paths: ProjectPaths | null = null

    describe('When the paths are resolved', () => {
      beforeEach(() => {
        paths = resolveProjectPaths({}, '/project')
      })

      afterEach(() => {
        paths = null
      })

      it('Then it should use the conventional locations under the project', () => {
        expect(paths).toEqual({
          wishlistFile: '/project/config/wishlist.yaml',
          igdbOverridesFile: '/project/config/igdb-overrides.yaml',
          artManifestFile: '/project/config/art-manifest.json',
          artDirectory: '/project/public/art',
          gameFactsFile: '/project/config/game-facts.json',
        })
      })
    })
  })

  describe('Given overrides: one relative, one absolute and one empty', () => {
    const environment = {
      WISHLIST_FILE: 'fixtures/list.yaml',
      ART_DIRECTORY: '/elsewhere/art',
      ART_MANIFEST_FILE: '',
    }
    let paths: ProjectPaths | null = null

    describe('When the paths are resolved', () => {
      beforeEach(() => {
        paths = resolveProjectPaths(environment, '/project')
      })

      afterEach(() => {
        paths = null
      })

      it('Then a relative value should resolve against the working directory', () => {
        expect(paths!.wishlistFile)
          .toBe(path.resolve('/project', 'fixtures/list.yaml'))
      })

      it('And an absolute value should be kept as it is', () => {
        expect(paths!.artDirectory).toBe('/elsewhere/art')
      })

      it('And an empty value should fall back to the default', () => {
        expect(paths!.artManifestFile)
          .toBe('/project/config/art-manifest.json')
      })
    })
  })
})
