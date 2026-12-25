import { describeRequestLocation } from './describe-request-location'

describe('Testing describeRequestLocation url:string', () => {
  describe('Given a URL carrying a secret in its query string', () => {
    const url = 'https://id.twitch.tv/oauth2/token?client_secret=hunter2&x=1#frag'

    describe('When it is described', () => {
      it('Then it should keep only the origin and path', () => {
        expect(describeRequestLocation(url))
          .toBe('https://id.twitch.tv/oauth2/token')
      })
    })
  })
})
