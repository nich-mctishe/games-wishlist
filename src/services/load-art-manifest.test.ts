import { loadArtManifest } from './load-art-manifest'

describe('Testing loadArtManifest artManifestFile:string readFile:OptionalTextFileReader', () => {
  describe('Given no manifest file exists yet', () => {
    const readFile = vi.fn().mockResolvedValue(undefined)

    describe('When the manifest is loaded', () => {
      it('Then it should be empty rather than an error', async () => {
        await expect(loadArtManifest('m.json', readFile)).resolves.toEqual({})
      })
    })
  })

  describe('Given a manifest file with one entry', () => {
    const entry = {
      igdbId: 1,
      igdbName: 'Stray',
      imageId: 'co1',
      matchKind: 'exact',
    }
    const readFile = vi.fn().mockResolvedValue(JSON.stringify({ stray: entry }))

    describe('When the manifest is loaded', () => {
      it('Then it should return the entry', async () => {
        await expect(loadArtManifest('m.json', readFile))
          .resolves.toEqual({ stray: entry })
      })
    })
  })

  describe('Given a corrupt manifest file', () => {
    const readFile = vi.fn().mockResolvedValue('{not json')

    describe('When the manifest is loaded', () => {
      it('Then it should reject instead of silently ignoring it', async () => {
        await expect(loadArtManifest('m.json', readFile)).rejects.toThrow()
      })
    })
  })
})
