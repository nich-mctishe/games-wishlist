import type { Game } from './game'

// "resolve" asks IGDB which game this is; "download-only" already knows from
// the manifest and just needs the missing image file again.
export type ArtTask = {
  game: Game
  action: 'resolve' | 'download-only'
}
