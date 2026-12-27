'use client'

import { useCallback, useMemo, useSyncExternalStore } from 'react'
import { parseViewOptions } from '../lib/view/parse-view-options'
import { serializeViewOptions } from '../lib/view/serialize-view-options'
import type { Console } from '../types/wishlist/console'
import type { ViewOptions } from '../types/view/view-options'

const VIEW_OPTIONS_CHANGED = 'wishlist:view-options-changed'

function subscribe(onChange: () => void): () => void {
  window.addEventListener('popstate', onChange)
  window.addEventListener(VIEW_OPTIONS_CHANGED, onChange)

  return () => {
    window.removeEventListener('popstate', onChange)
    window.removeEventListener(VIEW_OPTIONS_CHANGED, onChange)
  }
}

const readQueryString = (): string => window.location.search

// The static page is built without a query string, so the server (and the
// first hydration pass) always see the default view.
const readServerQueryString = (): string => ''

// The address bar is the single source of truth for the view, which makes
// every filtered view linkable and keeps the back button working.
export function useViewOptions(
  consoles: Console[]
): readonly [ViewOptions, (next: ViewOptions) => void] {
  const queryString = useSyncExternalStore(
    subscribe,
    readQueryString,
    readServerQueryString
  )
  const options = useMemo(
    () => parseViewOptions(new URLSearchParams(queryString), consoles),
    [queryString, consoles]
  )
  const updateOptions = useCallback((next: ViewOptions) => {
    const openGame = new URLSearchParams(window.location.search).get('game')
    // Opening or closing a game's details is a step the back button should
    // undo; typing in the search box is not.
    const changeHistory = next.game === (openGame ?? '')
      ? window.history.replaceState
      : window.history.pushState

    changeHistory.call(
      window.history,
      null,
      '',
      `${window.location.pathname}${serializeViewOptions(next)}`
    )
    window.dispatchEvent(new Event(VIEW_OPTIONS_CHANGED))
  }, [])

  return [options, updateOptions] as const
}
