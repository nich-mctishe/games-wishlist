import CancelIcon from '@mui/icons-material/Cancel'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import SportsEsportsIcon from '@mui/icons-material/SportsEsportsOutlined'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Image from 'next/image'
import { describeConsoleAvailability } from '../../lib/describe-console-availability'
import type { Console } from '../../types/console'
import type { GameWithArt } from '../../types/game-with-art'

type GameCardProps = {
  game: GameWithArt
  chosenConsole: string
  consoles: Console[]
}

const COVER_WIDTH = 264
const COVER_HEIGHT = 374

function CoverPlaceholder({ name }: { name: string }) {
  return (
    <Box
      role="img"
      aria-label={`No cover art for ${name}`}
      sx={{
        aspectRatio: `${COVER_WIDTH} / ${COVER_HEIGHT}`,
        display: 'grid',
        placeItems: 'center',
        bgcolor: 'action.hover',
        color: 'text.disabled',
      }}
    >
      <SportsEsportsIcon sx={{ fontSize: 56 }} />
    </Box>
  )
}

export function GameCard({ game, chosenConsole, consoles }: GameCardProps) {
  const { name, owned, played, artUrl } = game
  const availability = describeConsoleAvailability(
    game,
    chosenConsole,
    consoles
  )

  return (
    <Card
      component="article"
      variant="outlined"
      sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}
    >
      {artUrl
        ? (
          <Image
            src={artUrl}
            alt={`Cover art for ${name}`}
            width={COVER_WIDTH}
            height={COVER_HEIGHT}
            unoptimized
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        )
        : <CoverPlaceholder name={name} />}
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle1" component="h2" gutterBottom>
          {name}
        </Typography>
        <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
          <Chip
            size="small"
            icon={owned ? <CheckCircleIcon /> : <CancelIcon />}
            label={owned ? 'Owned' : 'Not owned'}
            color={owned ? 'success' : 'default'}
            variant={owned ? 'filled' : 'outlined'}
          />
          <Chip
            size="small"
            icon={played ? <CheckCircleIcon /> : <CancelIcon />}
            label={played ? 'Played' : 'Not played'}
            color={played ? 'info' : 'default'}
            variant={played ? 'filled' : 'outlined'}
          />
        </Stack>
        {availability && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 1.5 }}
          >
            {availability}
          </Typography>
        )}
      </CardContent>
    </Card>
  )
}
