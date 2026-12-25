'use client'

import FilterListIcon from '@mui/icons-material/FilterList'
import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import { useId, useState } from 'react'
import { countActiveFilters } from '../../lib/view/count-active-filters'
import type { Console } from '../../types/wishlist/console'
import type { ViewOptions } from '../../types/view/view-options'
import { ConsoleTabs } from '../console-tabs'
import { GameSearchField } from '../game-search-field'
import { WishlistControls } from '../wishlist-controls'

type FilterSidebarProps = {
  consoles: Console[]
  options: ViewOptions
  resultCount: number
  onChange: (options: ViewOptions) => void
}

// One set of markup for every screen. On a wide screen it is a sidebar. On a
// phone it is a sticky bar with the search box and a Filters button, and the
// rest opens beneath it, so the games are never pushed far down the page.
export function FilterSidebar({
  consoles,
  options,
  resultCount,
  onChange,
}: FilterSidebarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const panelId = useId()
  const activeFilters = countActiveFilters(options)

  return (
    <Box
      component="aside"
      aria-label="Filters"
      sx={{
        position: 'sticky',
        top: { xs: 0, md: 16 },
        zIndex: 2,
        bgcolor: 'background.default',
        py: { xs: 1, md: 0 },
        maxHeight: { xs: '100dvh', md: 'calc(100vh - 32px)' },
        overflowY: 'auto',
      }}
    >
      <Stack direction={{ xs: 'row', md: 'column' }} sx={{ gap: 1 }}>
        <GameSearchField
          value={options.searchTerm}
          onChange={(searchTerm) => onChange({ ...options, searchTerm })}
        />
        <Button
          variant="outlined"
          aria-label={activeFilters > 0
            ? `Filters (${activeFilters} active)`
            : 'Filters'}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((wasOpen) => !wasOpen)}
          sx={{ display: { md: 'none' }, flexShrink: 0 }}
        >
          <Badge badgeContent={activeFilters} color="primary">
            <FilterListIcon sx={{ mr: 1 }} />
          </Badge>
          Filters
        </Button>
      </Stack>
      <Stack
        id={panelId}
        sx={{
          display: { xs: isOpen ? 'flex' : 'none', md: 'flex' },
          gap: 3,
          mt: 2,
        }}
      >
        <ConsoleTabs
          consoles={consoles}
          selectedConsole={options.console}
          onSelect={(consoleSlug) =>
            onChange({ ...options, console: consoleSlug })}
        />
        <WishlistControls
          options={options}
          resultCount={resultCount}
          onChange={onChange}
        />
        <Button
          variant="contained"
          onClick={() => setIsOpen(false)}
          sx={{ display: { md: 'none' } }}
        >
          Show {resultCount} {resultCount === 1 ? 'game' : 'games'}
        </Button>
      </Stack>
    </Box>
  )
}
