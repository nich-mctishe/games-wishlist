import type { ArtManifestEntry } from './art-manifest-entry'
import type { SharedCover } from './shared-cover'

export type MatchedCover = {
  slug: string
  igdbName: string
  igdbId: number
  matchKind: ArtManifestEntry['matchKind']
}

export type SyncReport = {
  matched: MatchedCover[]
  notFound: string[]
  failed: { slug: string, reason: string }[]
  alreadyMatched: number
  unknownRefreshSlugs: string[]
  unusedOverrideSlugs: string[]
  sharedCovers: SharedCover[]
  staleCoverSlugs: string[]
}
