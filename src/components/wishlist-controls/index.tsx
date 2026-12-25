'use client'

import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import type { SortKey, ViewOptions } from '../../types/view/view-options'
import { OwnershipFilterToggle } from '../ownership-filter-toggle'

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
    <Stack spacing={2}>
      <TextField
        select
        label="Sort by"
        size="small"
        value={options.sortBy}
        onChange={(event) =>
          onChange({ ...options, sortBy: event.target.value as SortKey })}
        slotProps={{ select: { native: true } }}
      >
        {(Object.keys(SORT_LABELS) as SortKey[]).map((sortKey) => (
          <option key={sortKey} value={sortKey}>
            {SORT_LABELS[sortKey]}
          </option>
        ))}
      </TextField>
      <OwnershipFilterToggle
        value={options.ownership}
        onChange={(ownership) => onChange({ ...options, ownership })}
      />
      <Typography aria-live="polite" color="text.secondary">
        {resultCount} {resultCount === 1 ? 'game' : 'games'}
      </Typography>
    </Stack>
  )
}
