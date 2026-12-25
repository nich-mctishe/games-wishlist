// jsdom reports a 1024px wide window, so components that switch layout at a
// breakpoint need the screen size pinned down explicitly. Returns a function
// that puts the original back.
export function stubMatchMedia(matches: boolean): () => void {
  const original = window.matchMedia

  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }))

  return () => {
    window.matchMedia = original
  }
}
