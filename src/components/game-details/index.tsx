'use client'

import AccessTimeIcon from '@mui/icons-material/AccessTime'
import CloseIcon from '@mui/icons-material/Close'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Image from 'next/image'
import { useId } from 'react'
import { describeReportCount } from '../../lib/facts/describe-report-count'
import { listGameConsoleGroups } from '../../lib/view/list-game-console-groups'
import { listTimeToBeatFigures } from '../../lib/facts/list-time-to-beat-figures'
import type { Console } from '../../types/wishlist/console'
import type { GameWithArt } from '../../types/wishlist/game-with-art'
import { ConsoleIcon } from '../console-icon'

type GameDetailsProps = {
  game: GameWithArt
  consoles: Console[]
  onClose: () => void
}

// A side panel over the page rather than a separate page, so the filters and
// scroll position behind it are exactly as the visitor left them.
export function GameDetails({ game, consoles, onClose }: GameDetailsProps) {
  const titleId = useId()

  return (
    <Drawer
      open
      anchor="right"
      onClose={onClose}
      slotProps={{
        paper: {
          role: 'dialog',
          'aria-modal': true,
          'aria-labelledby': titleId,
          sx: { width: { xs: '100vw', sm: 420 } },
        },
      }}
    >
      <Stack sx={{ p: 2, gap: 2 }}>
        <Stack
          direction="row"
          sx={{ alignItems: 'flex-start', justifyContent: 'space-between' }}
        >
          <Typography id={titleId} variant="h5" component="h2">
            {game.name}
          </Typography>
          <IconButton aria-label="Close game details" onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Stack>
        {game.artUrl && (
          <Box sx={{ maxWidth: 260, alignSelf: 'center' }}>
            <Image
              src={game.artUrl}
              alt={`Cover art for ${game.name}`}
              width={264}
              height={374}
              unoptimized
              style={{ width: '100%', height: 'auto', borderRadius: 8 }}
            />
          </Box>
        )}
        <Stack direction="row" sx={{ gap: 1 }}>
          <Chip
            size="small"
            label={game.owned ? 'Owned' : 'Not owned'}
            color={game.owned ? 'success' : 'default'}
            variant={game.owned ? 'filled' : 'outlined'}
          />
          <Chip
            size="small"
            label={game.played ? 'Played' : 'Not played'}
            color={game.played ? 'info' : 'default'}
            variant={game.played ? 'filled' : 'outlined'}
          />
        </Stack>
        {game.genres && (
          <Stack
            direction="row"
            component="ul"
            aria-label={`Genres for ${game.name}`}
            sx={{ flexWrap: 'wrap', gap: 1, listStyle: 'none', m: 0, p: 0 }}
          >
            {game.genres.map((genre) => (
              <li key={genre}>
                <Chip size="small" variant="outlined" label={genre} />
              </li>
            ))}
          </Stack>
        )}
        {game.summary && (
          <Typography variant="body2" color="text.secondary">
            {game.summary}
          </Typography>
        )}
        {game.timeToBeat && (
          <Stack sx={{ gap: 1 }}>
            <Typography variant="subtitle2" component="h3">
              Time to beat
            </Typography>
            <Stack
              direction="row"
              component="ul"
              aria-label={`Time to beat ${game.name}`}
              sx={{ flexWrap: 'wrap', gap: 1, listStyle: 'none', m: 0, p: 0 }}
            >
              {listTimeToBeatFigures(game.timeToBeat).map(
                ({ label, hours }) => (
                  <li key={label}>
                    <Chip
                      icon={<AccessTimeIcon />}
                      label={`${label}: ${hours} h`}
                      variant="outlined"
                    />
                  </li>
                )
              )}
            </Stack>
            {describeReportCount(game.timeToBeat.reportCount) && (
              <Typography variant="caption" color="text.secondary">
                {describeReportCount(game.timeToBeat.reportCount)}
              </Typography>
            )}
          </Stack>
        )}
        {listGameConsoleGroups(game, consoles).map((group) => (
          <Stack key={group.heading} sx={{ gap: 1 }}>
            <Typography variant="subtitle2" component="h3">
              {group.heading}
            </Typography>
            <Stack
              direction="row"
              component="ul"
              aria-label={`${group.heading} for ${game.name}`}
              sx={{ flexWrap: 'wrap', gap: 1, listStyle: 'none', m: 0, p: 0 }}
            >
              {group.consoles.map(({ slug, label, consoleOwned }) => (
                <li key={slug}>
                  <Chip
                    icon={<ConsoleIcon slug={slug} size={20} />}
                    label={label}
                    variant={group.heading === 'Owned on' ? 'filled' : 'outlined'}
                    color={
                      group.heading === 'Owned on' || consoleOwned
                        ? 'success'
                        : 'primary'
                    }
                  />
                </li>
              ))}
            </Stack>
          </Stack>
        ))}
      </Stack>
    </Drawer>
  )
}
