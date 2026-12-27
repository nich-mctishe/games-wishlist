import type { IgdbGame } from '../../types/igdb/igdb-game'
import type { RankedIgdbCandidate } from '../../types/igdb/ranked-igdb-candidate'
import { compareRankedIgdbCandidates } from './compare-ranked-igdb-candidates'
import { isPreferredGameType } from './is-preferred-game-type'
import { normalizeGameName } from '../text/normalize-game-name'
import { scorePlatformMatch } from './score-platform-match'

export function rankIgdbCandidates(
  gameName: string,
  candidates: IgdbGame[],
  wantedPlatformIds: number[]
): RankedIgdbCandidate[] {
  const wanted = normalizeGameName(gameName)

  return candidates
    .map((candidate, position): RankedIgdbCandidate => {
      const candidateName = normalizeGameName(candidate.name)

      return {
        candidate,
        isPreferredType: isPreferredGameType(candidate.game_type?.type),
        isNameMatch: candidateName === wanted,
        platformScore: scorePlatformMatch(
          candidate.platforms,
          wantedPlatformIds
        ),
        startsWithWantedName: candidateName.startsWith(wanted),
        nameLength: candidateName.length,
        position,
      }
    })
    .sort(compareRankedIgdbCandidates)
}
