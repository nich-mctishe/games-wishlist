import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import type { Console } from '../../types/console'
import type { GameWithArt } from '../../types/game-with-art'
import { GameCard } from '../game-card'

type GameGridProps = {
  games: GameWithArt[]
  chosenConsole: string
  consoles: Console[]
}

export function GameGrid({ games, chosenConsole, consoles }: GameGridProps) {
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
            chosenConsole={chosenConsole}
            consoles={consoles}
          />
        </li>
      ))}
    </Box>
  )
}
