'use client'

import TextField from '@mui/material/TextField'

type GameSearchFieldProps = {
  value: string
  onChange: (searchTerm: string) => void
}

export function GameSearchField({ value, onChange }: GameSearchFieldProps) {
  return (
    <TextField
      label="Search games"
      type="search"
      size="small"
      fullWidth
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}
