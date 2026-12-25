import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import type { Console } from '../../types/wishlist/console'
import type { GameWithArt } from '../../types/wishlist/game-with-art'
import { GameCard } from '../game-card'

type GameGridProps = {
  games: GameWithArt[]
  consoles: Console[]
  onSelectGame: (gameSlug: string) => void
}

export function GameGrid({
  games,
  consoles,
  onSelectGame,
}: GameGridProps) {
  if (games.length === 0) {
    return (
      <Typography role="status" color="text.secondary" sx={{ py: 6 }} align="center">
        No games match your filters.
      </Typography>
    )
  }

  return (
    <Box
      component="ul"
      sx={{
        listStyle: 'none',
        m: 0,
        p: 0,
        display: 'grid',
        gap: 2,
        gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
      }}
    >
      {games.map((game) => (
        <li key={game.slug}>
          <GameCard
            game={game}
            consoles={consoles}
            onSelect={onSelectGame}
          />
        </li>
      ))}
    </Box>
  )
}
