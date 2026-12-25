'use client'

import Box from '@mui/material/Box'
import { useMemo } from 'react'
import { useViewOptions } from '../../hooks/use-view-options'
import { selectGames } from '../../lib/select-games'
import type { Console } from '../../types/console'
import type { GameWithArt } from '../../types/game-with-art'
import { ConsoleTabs } from '../console-tabs'
import { GameGrid } from '../game-grid'
import { WishlistControls } from '../wishlist-controls'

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

  return (
    <Box>
      <ConsoleTabs
        consoles={consoles}
        selectedConsole={options.console}
        onSelect={(consoleSlug) =>
          updateOptions({ ...options, console: consoleSlug })}
      />
      <WishlistControls
        options={options}
        resultCount={visibleGames.length}
        onChange={updateOptions}
      />
      <GameGrid
        games={visibleGames}
        chosenConsole={options.console}
        consoles={consoles}
      />
    </Box>
  )
}
