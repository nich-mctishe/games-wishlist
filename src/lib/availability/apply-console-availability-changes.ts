import { isMap, isSeq, parseDocument } from 'yaml'
import type { ConsoleAvailabilityChange } from '../../types/availability/console-availability-change'

// Edits only the consoles lists in the wishlist text. Comments and the layout
// of everything else are kept. A list is never emptied, because every game
// needs at least one console.
export function applyConsoleAvailabilityChanges(
  yamlText: string,
  changes: ConsoleAvailabilityChange[],
  shouldRemove: boolean
): string {
  const document = parseDocument(yamlText)
  const games = document.get('games')

  if (!isSeq(games)) {
    throw new Error('The wishlist has no games list')
  }

  for (const change of changes) {
    const game = games.items.find(
      (item) => isMap(item) && item.get('slug') === change.slug
    )
    const consoles = isMap(game) ? game.get('consoles', true) : undefined

    if (!isSeq(consoles)) {
      continue
    }

    const current = consoles.toJSON() as string[]
    const kept = shouldRemove
      ? current.filter((slug) => !change.remove.includes(slug))
      : current
    const next = [...kept, ...change.add]

    if (next.length > 0) {
      consoles.items = document.createNode(next).items
    }
  }

  return document.toString({ flowCollectionPadding: false, lineWidth: 0 })
}
