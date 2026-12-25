'use client'

import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import { useTheme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'
import AppsIcon from '@mui/icons-material/Apps'
import { ALL_CONSOLES } from '../../lib/view/default-view-options'
import type { Console } from '../../types/wishlist/console'
import { ConsoleIcon } from '../console-icon'

type ConsoleTabsProps = {
  consoles: Console[]
  selectedConsole: string
  onSelect: (consoleSlug: string) => void
}

export function ConsoleTabs({
  consoles,
  selectedConsole,
  onSelect,
}: ConsoleTabsProps) {
  // The sidebar lists consoles top to bottom, so the arrow keys must follow.
  const theme = useTheme()
  const isSidebar = useMediaQuery(theme.breakpoints.up('md'))

  return (
    <Tabs
      orientation={isSidebar ? 'vertical' : 'horizontal'}
      value={selectedConsole}
      onChange={(_event, consoleSlug: string) => onSelect(consoleSlug)}
      aria-label="Filter games by console"
      sx={{
        // Every console is visible at once: stacked in the sidebar, wrapped
        // onto extra rows on a phone. The sliding indicator cannot follow
        // either, so the selected tab is drawn as a filled pill instead.
        '& .MuiTabs-list': { flexWrap: isSidebar ? 'nowrap' : 'wrap', gap: 1 },
        '& .MuiTabs-indicator': { display: 'none' },
        '& .MuiTab-root': {
          minHeight: 48,
          maxWidth: 'none',
          justifyContent: 'flex-start',
          textAlign: 'left',
          textTransform: 'none',
          border: 1,
          borderColor: 'divider',
          borderRadius: 2,
        },
        '& .MuiTab-root.Mui-selected': {
          borderColor: 'primary.main',
          bgcolor: 'action.selected',
        },
      }}
    >
      <Tab
        value={ALL_CONSOLES}
        label="All consoles"
        icon={<AppsIcon />}
        iconPosition="start"
      />
      {consoles.map(({ slug, name, owned }) => (
        <Tab
          key={slug}
          value={slug}
          label={(
            <Stack
              direction="row"
              sx={{
                alignItems: 'center',
                justifyContent: 'space-between',
                flexGrow: 1,
                gap: 1,
              }}
            >
              {name}
              <Chip
                size="small"
                variant="outlined"
                color={owned ? 'success' : 'primary'}
                label={owned ? 'Owned' : 'Wishlist'}
              />
            </Stack>
          )}
          icon={<ConsoleIcon slug={slug} />}
          iconPosition="start"
        />
      ))}
    </Tabs>
  )
}
