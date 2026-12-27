import AccessTimeIcon from '@mui/icons-material/AccessTime'
import CancelIcon from '@mui/icons-material/Cancel'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import SportsEsportsIcon from '@mui/icons-material/SportsEsportsOutlined'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import ButtonBase from '@mui/material/ButtonBase'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Image from 'next/image'
import { pickHeadlineHours } from '../../lib/facts/pick-headline-hours'
import type { Console } from '../../types/wishlist/console'
import type { GameWithArt } from '../../types/wishlist/game-with-art'
import { ConsoleLogoPills } from '../console-logo-pills'

type GameCardProps = {
  game: GameWithArt
  consoles: Console[]
  onSelect: (gameSlug: string) => void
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

export function GameCard({
  game,
  consoles,
  onSelect,
}: GameCardProps) {
  const { name, slug, owned, played, artUrl } = game
  const headlineHours = pickHeadlineHours(game.timeToBeat)

  return (
    <Card
      component="article"
      variant="outlined"
      sx={{
        position: 'relative',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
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
          {/* The button is the card's only control. Its ::after stretches
              over the whole card, so a click anywhere opens the details. */}
          <ButtonBase
            aria-haspopup="dialog"
            onClick={() => onSelect(slug)}
            sx={{
              font: 'inherit',
              textAlign: 'left',
              // ButtonBase is position: relative, which would trap the
              // stretched ::after inside the title. Static lets it reach the
              // card, which is the positioned ancestor.
              position: 'static',
              '&::after': { content: '""', position: 'absolute', inset: 0 },
              '&.Mui-focusVisible::after': {
                outline: '2px solid',
                outlineColor: 'primary.main',
                outlineOffset: -2,
                borderRadius: 1,
              },
            }}
          >
            {name}
          </ButtonBase>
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
          {headlineHours && (
            <Chip
              size="small"
              icon={<AccessTimeIcon />}
              label={`About ${headlineHours} h to beat`}
              variant="outlined"
            />
          )}
        </Stack>
        <ConsoleLogoPills game={game} consoles={consoles} />
      </CardContent>
    </Card>
  )
}
