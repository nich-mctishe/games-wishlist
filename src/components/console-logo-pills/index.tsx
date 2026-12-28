import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import { describeConsolePill } from '../../lib/view/describe-console-pill'
import { listGameConsoleGroups } from '../../lib/view/list-game-console-groups'
import type { Console } from '../../types/wishlist/console'
import type { Game } from '../../types/wishlist/game'
import { ConsoleIcon } from '../console-icon'

type ConsoleLogoPillsProps = {
  game: Game
  consoles: Console[]
}

// Logos only, to keep a card quiet. The border says whether you own the
// console (green) or still want it (blue). Where you own the game itself the
// pill is tinted and carries a tick, so that does not depend on colour. Each
// pill is named in words for screen readers and as a tooltip, since the logo
// alone is only a picture.
export function ConsoleLogoPills({ game, consoles }: ConsoleLogoPillsProps) {
  const groups = listGameConsoleGroups(game, consoles)
  const ownedHere = new Set(
    groups.find(({ heading }) => heading === 'Owned on')
      ?.consoles.map(({ slug }) => slug)
  )
  const available = groups.find(({ heading }) => heading === 'Available on')!

  return (
    <Stack
      direction="row"
      role="group"
      aria-label={`Available on, for ${game.name}`}
      sx={{ flexWrap: 'wrap', gap: 0.75, mt: 1.5 }}
    >
      {available.consoles.map(({ slug, label, consoleOwned }) => {
        const gameOwnedHere = ownedHere.has(slug)
        const description = describeConsolePill(
          { slug, label, consoleOwned },
          gameOwnedHere
        )

        return (
          <Box
            key={slug}
            role="img"
            aria-label={description}
            title={description}
            sx={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              px: 1,
              py: 0.5,
              border: 2,
              borderRadius: 999,
              borderColor: consoleOwned ? 'success.main' : 'primary.main',
              bgcolor: gameOwnedHere ? 'action.selected' : 'transparent',
            }}
          >
            <ConsoleIcon slug={slug} size={20} />
            {gameOwnedHere && (
              <CheckCircleIcon
                sx={{
                  position: 'absolute',
                  top: -8,
                  right: -6,
                  fontSize: 16,
                  color: 'success.main',
                  // A ring in the page colour keeps the tick clear of the
                  // border behind it.
                  bgcolor: 'background.paper',
                  borderRadius: '50%',
                }}
              />
            )}
          </Box>
        )
      })}
    </Stack>
  )
}
