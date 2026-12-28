'use client'

import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { HOURS_TO_BEAT_FILTERS } from '../../types/view/view-options'
import type {
  HoursToBeatFilter,
  SortKey,
  ViewOptions,
} from '../../types/view/view-options'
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

const HOURS_TO_BEAT_LABELS: Record<HoursToBeatFilter, string> = {
  'any': 'Any length',
  'under-10': 'Under 10 hours',
  '10-to-25': '10 to 25 hours',
  '25-to-50': '25 to 50 hours',
  '50-or-more': '50 hours or more',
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
      <TextField
        select
        label="Hours to beat"
        size="small"
        value={options.hoursToBeat}
        onChange={(event) =>
          onChange({
            ...options,
            hoursToBeat: event.target.value as HoursToBeatFilter,
          })}
        helperText={options.hoursToBeat === 'any'
          ? undefined
          : 'Games with no time on IGDB are hidden.'}
        slotProps={{ select: { native: true } }}
      >
        {HOURS_TO_BEAT_FILTERS.map((hoursToBeat) => (
          <option key={hoursToBeat} value={hoursToBeat}>
            {HOURS_TO_BEAT_LABELS[hoursToBeat]}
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
