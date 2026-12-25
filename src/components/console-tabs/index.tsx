'use client'

import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import AppsIcon from '@mui/icons-material/Apps'
import { ALL_CONSOLES } from '../../lib/default-view-options'
import type { Console } from '../../types/console'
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
  return (
    <Tabs
      value={selectedConsole}
      onChange={(_event, consoleSlug: string) => onSelect(consoleSlug)}
      variant="scrollable"
      scrollButtons="auto"
      allowScrollButtonsMobile
      aria-label="Filter games by console"
    >
      <Tab
        value={ALL_CONSOLES}
        label="All consoles"
        icon={<AppsIcon />}
        iconPosition="start"
      />
      {consoles.map(({ slug, name }) => (
        <Tab
          key={slug}
          value={slug}
          label={name}
          icon={<ConsoleIcon slug={slug} />}
          iconPosition="start"
        />
      ))}
    </Tabs>
  )
}
