'use client'

import FormControlLabel from '@mui/material/FormControlLabel'
import Stack from '@mui/material/Stack'
import Switch from '@mui/material/Switch'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import type { SortKey, ViewOptions } from '../../types/view-options'

type WishlistControlsProps = {
  options: ViewOptions
  resultCount: number
  onChange: (options: ViewOptions) => void
}

const SORT_LABELS: Record<SortKey, string> = {
  name: 'Name (A to Z)',
  owned: 'Owned first',
  played: 'Played first',
}

export function WishlistControls({
  options,
  resultCount,
  onChange,
}: WishlistControlsProps) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      sx={{ alignItems: { sm: 'center' }, my: 2 }}
    >
      <TextField
        label="Search games"
        type="search"
        size="small"
        value={options.searchTerm}
        onChange={(event) =>
          onChange({ ...options, searchTerm: event.target.value })}
        sx={{ flexGrow: 1 }}
      />
      <TextField
        select
        label="Sort by"
        size="small"
        value={options.sortBy}
        onChange={(event) =>
          onChange({ ...options, sortBy: event.target.value as SortKey })}
        slotProps={{ select: { native: true } }}
        sx={{ minWidth: 180 }}
      >
        {(Object.keys(SORT_LABELS) as SortKey[]).map((sortKey) => (
          <option key={sortKey} value={sortKey}>
            {SORT_LABELS[sortKey]}
          </option>
        ))}
      </TextField>
      <FormControlLabel
        label="Hide owned games"
        control={(
          <Switch
            checked={options.hideOwned}
            onChange={(event) =>
              onChange({ ...options, hideOwned: event.target.checked })}
          />
        )}
      />
      <Typography
        aria-live="polite"
        color="text.secondary"
        sx={{ whiteSpace: 'nowrap' }}
      >
        {resultCount} {resultCount === 1 ? 'game' : 'games'}
      </Typography>
    </Stack>
  )
}
