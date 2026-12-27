import { act, renderHook } from '@testing-library/react'
import { buildConsole } from '../testing/build-console'
import { DEFAULT_VIEW_OPTIONS } from '../lib/view/default-view-options'
import { useViewOptions } from './use-view-options'

const consoles = [
  buildConsole({ slug: 'ps5' }),
  buildConsole({ name: 'Mac', slug: 'mac' }),
]

describe('Testing useViewOptions consoles:Console[]', () => {
  afterEach(() => {
    window.history.replaceState(null, '', '/')
  })

  describe('Given the address is /?console=mac&show=wishlist', () => {
    beforeEach(() => {
      window.history.replaceState(null, '', '/?console=mac&show=wishlist')
    })

    describe('When the hook is rendered', () => {
      it('Then the options should come from the address', () => {
        const { result } = renderHook(() => useViewOptions(consoles))

        expect(result.current[0]).toEqual({
          ...DEFAULT_VIEW_OPTIONS,
          console: 'mac',
          ownership: 'wishlist',
        })
      })
    })
  })

  describe('Given the address is /games/ with no query', () => {
    beforeEach(() => {
      window.history.replaceState(null, '', '/games/')
    })

    describe('When the options are updated to search "zelda"', () => {
      it('Then it should re-render with them and rewrite the address', () => {
        const { result } = renderHook(() => useViewOptions(consoles))

        act(() => {
          result.current[1]({ ...DEFAULT_VIEW_OPTIONS, searchTerm: 'zelda' })
        })

        expect(result.current[0].searchTerm).toBe('zelda')
        expect(window.location.pathname).toBe('/games/')
        expect(window.location.search).toBe('?q=zelda')
      })

      it('And going back to the defaults should clear the query string', () => {
        const { result } = renderHook(() => useViewOptions(consoles))

        act(() => {
          result.current[1]({ ...DEFAULT_VIEW_OPTIONS, searchTerm: 'zelda' })
        })
        act(() => {
          result.current[1](DEFAULT_VIEW_OPTIONS)
        })

        expect(window.location.search).toBe('')
      })
    })

    describe('When the user navigates back (popstate)', () => {
      it('Then the options should follow the address', () => {
        const { result } = renderHook(() => useViewOptions(consoles))

        act(() => {
          window.history.replaceState(null, '', '/games/?sort=played')
          window.dispatchEvent(new PopStateEvent('popstate'))
        })

        expect(result.current[0].sortBy).toBe('played')
      })
    })

    describe('When the component unmounts', () => {
      it('Then it should stop listening for changes', () => {
        const removeListener = vi.spyOn(window, 'removeEventListener')
        const { unmount } = renderHook(() => useViewOptions(consoles))

        unmount()

        expect(removeListener).toHaveBeenCalledWith(
          'popstate',
          expect.any(Function)
        )
      })
    })

    describe('When a game is opened and then closed', () => {
      it('Then each should add a history entry so back closes it', () => {
        const pushState = vi.spyOn(window.history, 'pushState')
        const replaceState = vi.spyOn(window.history, 'replaceState')
        const { result } = renderHook(() => useViewOptions(consoles))

        act(() => {
          result.current[1]({ ...DEFAULT_VIEW_OPTIONS, game: 'stray' })
        })

        expect(pushState).toHaveBeenCalledTimes(1)
        expect(window.location.search).toBe('?game=stray')
        expect(result.current[0].game).toBe('stray')

        replaceState.mockClear()
        act(() => {
          result.current[1]({
            ...DEFAULT_VIEW_OPTIONS,
            game: 'stray',
            searchTerm: 'cat',
          })
        })

        expect(pushState).toHaveBeenCalledTimes(1)
        expect(replaceState).toHaveBeenCalledTimes(1)

        act(() => {
          result.current[1](DEFAULT_VIEW_OPTIONS)
        })

        expect(pushState).toHaveBeenCalledTimes(2)
        expect(window.location.search).toBe('')
      })
    })
  })
})
