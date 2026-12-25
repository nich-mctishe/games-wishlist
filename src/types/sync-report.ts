import type { ArtManifestEntry } from './art-manifest-entry'

export type DownloadedCover = {
  slug: string
  igdbName: string
  igdbId: number
  matchKind: ArtManifestEntry['matchKind']
}

export type SyncReport = {
  downloaded: DownloadedCover[]
  notFound: string[]
  failed: { slug: string, reason: string }[]
  alreadyCached: number
  unknownRefreshSlugs: string[]
  unusedOverrideSlugs: string[]
}
