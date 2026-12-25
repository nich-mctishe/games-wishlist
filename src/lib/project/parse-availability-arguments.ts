import type { AvailabilityMode } from '../../types/availability/console-availability-report'

export function parseAvailabilityArguments(
  argumentList: string[]
): AvailabilityMode {
  const unknown = argumentList.find(
    (argument) => argument !== '--apply' && argument !== '--prune'
  )

  if (unknown !== undefined) {
    throw new Error(`Unknown argument: ${unknown}`)
  }

  const isApplying = argumentList.includes('--apply')
  const isPruning = argumentList.includes('--prune')

  if (isPruning && !isApplying) {
    throw new Error('--prune only works together with --apply')
  }

  if (!isApplying) {
    return 'report'
  }

  return isPruning ? 'add-and-remove' : 'add'
}
