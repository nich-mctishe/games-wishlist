'use client'

import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import { OWNERSHIP_FILTERS } from '../../types/view/view-options'
import type { OwnershipFilter } from '../../types/view/view-options'

type OwnershipFilterToggleProps = {
  value: OwnershipFilter
  onChange: (ownership: OwnershipFilter) => void
}

const OWNERSHIP_LABELS: Record<OwnershipFilter, string> = {
  all: 'All',
  wishlist: 'Wishlist',
  library: 'Library',
}

export function OwnershipFilterToggle({
  value,
  onChange,
}: OwnershipFilterToggleProps) {
  return (
    <ToggleButtonGroup
      exclusive
      fullWidth
      size="small"
      color="primary"
      value={value}
      // Clicking the selected button reports null; keep the current view.
      onChange={(_event, ownership: OwnershipFilter | null) => {
        if (ownership) {
          onChange(ownership)
        }
      }}
      aria-label="Show games"
    >
      {OWNERSHIP_FILTERS.map((ownership) => (
        <ToggleButton key={ownership} value={ownership}>
          {OWNERSHIP_LABELS[ownership]}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  )
}
