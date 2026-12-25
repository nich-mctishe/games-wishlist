import { pauseFor } from './pause-for'

describe('Testing pauseFor milliseconds:number', () => {
  describe('Given fake timers and a 500 millisecond pause', () => {
    beforeEach(() => {
      vi.useFakeTimers()
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    describe('When time advances', () => {
      it('Then it should resolve only once the full delay has passed', async () => {
        let finished = false
        const pause = pauseFor(500).then(() => {
          finished = true
        })

        await vi.advanceTimersByTimeAsync(499)
        expect(finished).toBe(false)

        await vi.advanceTimersByTimeAsync(1)
        await pause
        expect(finished).toBe(true)
      })
    })
  })
})
