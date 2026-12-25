import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import { listGameConsoleGroups } from '../../lib/view/list-game-console-groups'
import type { Console } from '../../types/wishlist/console'
import type { Game } from '../../types/wishlist/game'
import { ConsoleIcon } from '../console-icon'

type ConsoleLogoPillsProps = {
  game: Game
  consoles: Console[]
}

// Logos only, to keep a card quiet. The border says whether you own the
// console (green) or still want it (blue); a tint marks where the game itself
// is owned. Each pill is named for screen readers, since the logo alone is
// only a picture.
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
        const description = ownedHere.has(slug)
          ? `${label}, game owned here`
          : label

        return (
          <Box
            key={slug}
            role="img"
            aria-label={description}
            title={description}
            sx={{
              display: 'flex',
              alignItems: 'center',
              px: 1,
              py: 0.5,
              border: 2,
              borderRadius: 999,
              borderColor: consoleOwned ? 'success.main' : 'primary.main',
              bgcolor: ownedHere.has(slug) ? 'action.selected' : 'transparent',
            }}
          >
            <ConsoleIcon slug={slug} size={20} />
          </Box>
        )
      })}
    </Stack>
  )
}
