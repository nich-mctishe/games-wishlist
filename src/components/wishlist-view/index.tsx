'use client'

import Box from '@mui/material/Box'
import { useMemo } from 'react'
import { useViewOptions } from '../../hooks/use-view-options'
import { selectGames } from '../../lib/view/select-games'
import type { Console } from '../../types/wishlist/console'
import type { GameWithArt } from '../../types/wishlist/game-with-art'
import { FilterSidebar } from '../filter-sidebar'
import { GameDetails } from '../game-details'
import { GameGrid } from '../game-grid'

type WishlistViewProps = {
  consoles: Console[]
  games: GameWithArt[]
}

export function WishlistView({ consoles, games }: WishlistViewProps) {
  const [options, updateOptions] = useViewOptions(consoles)
  const visibleGames = useMemo(
    () => selectGames(games, options),
    [games, options]
  )

  const openGame = games.find(({ slug }) => slug === options.game)

  return (
    <Box
      sx={{
        display: 'grid',
        gap: 3,
        gridTemplateColumns: { xs: '1fr', md: '300px minmax(0, 1fr)' },
        alignItems: 'start',
      }}
    >
      <FilterSidebar
        consoles={consoles}
        options={options}
        resultCount={visibleGames.length}
        onChange={updateOptions}
      />
      <GameGrid
        games={visibleGames}
        consoles={consoles}
        onSelectGame={(gameSlug) =>
          updateOptions({ ...options, game: gameSlug })}
      />
      {openGame && (
        <GameDetails
          game={openGame}
          consoles={consoles}
          onClose={() => updateOptions({ ...options, game: '' })}
        />
      )}
    </Box>
  )
}
