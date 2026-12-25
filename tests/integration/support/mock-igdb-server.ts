import { createServer } from 'node:http'
import type { IncomingMessage, Server, ServerResponse } from 'node:http'
import type { AddressInfo } from 'node:net'

export type CatalogueGame = {
  id: number
  name: string
  imageId: string
  type?: string
  year?: number
  platforms?: number[]
  summary?: string
  genres?: string[]
  // Normal-pace hours; the mock reports them to the endpoint in seconds.
  hoursToBeat?: number
}

export type RecordedRequest = {
  method: string
  path: string
  body: string
}

export const CLIENT_SECRET = 'test-secret-value-1234'

export class MockIgdbServer {
  readonly requests: RecordedRequest[] = []
  rejectCredentials = false
  private readonly searches = new Map<string, CatalogueGame[]>()
  private readonly gamesById = new Map<number, CatalogueGame>()
  private readonly failingImageIds = new Set<string>()
  private server: Server | undefined
  private port = 0

  get baseUrl(): string {
    return `http://127.0.0.1:${this.port}`
  }

  addGame(game: CatalogueGame): void {
    this.gamesById.set(game.id, game)
    this.addSearchResult(game.name, game)
  }

  addSearchResult(searchedName: string, game: CatalogueGame): void {
    this.gamesById.set(game.id, game)
    this.searches.set(searchedName, [
      ...(this.searches.get(searchedName) ?? []),
      game,
    ])
  }

  failImage(imageId: string): void {
    this.failingImageIds.add(imageId)
  }

  clearRequests(): void {
    this.requests.length = 0
  }

  async start(): Promise<void> {
    this.server = createServer((request, response) => {
      void this.handle(request, response)
    })

    await new Promise<void>((resolve) =>
      this.server!.listen(0, '127.0.0.1', resolve)
    )
    this.port = (this.server.address() as AddressInfo).port
  }

  async stop(): Promise<void> {
    await new Promise<void>((resolve) =>
      this.server ? this.server.close(() => resolve()) : resolve()
    )
  }

  private async handle(
    request: IncomingMessage,
    response: ServerResponse
  ): Promise<void> {
    const chunks: Buffer[] = []

    for await (const chunk of request) {
      chunks.push(chunk as Buffer)
    }

    const body = Buffer.concat(chunks).toString('utf8')
    const path = request.url ?? ''

    this.requests.push({ method: request.method ?? '', path, body })

    if (path === '/token') {
      return this.handleToken(body, response)
    }

    if (path === '/api/games') {
      return this.handleGames(request, body, response)
    }

    if (path === '/api/game_time_to_beats') {
      return this.handleTimesToBeat(request, body, response)
    }

    if (path.startsWith('/images/t_cover_big/')) {
      return this.handleImage(path, response)
    }

    response.writeHead(404).end()
  }

  private handleToken(body: string, response: ServerResponse): void {
    const sentSecret = new URLSearchParams(body).get('client_secret')

    if (this.rejectCredentials || sentSecret !== CLIENT_SECRET) {
      response.writeHead(403).end('{"message":"invalid client"}')

      return
    }

    response.writeHead(200, { 'Content-Type': 'application/json' })
    response.end(JSON.stringify({ access_token: 'test-token' }))
  }

  private handleGames(
    request: IncomingMessage,
    body: string,
    response: ServerResponse
  ): void {
    if (request.headers.authorization !== 'Bearer test-token') {
      response.writeHead(401).end()

      return
    }

    const searchMatch = /search "((?:[^"\\]|\\.)*)"/.exec(body)
    const idMatch = /where id = \(?([\d,]+)\)?;/.exec(body)
    const results = searchMatch
      ? this.searches.get(searchMatch[1]) ?? []
      : (idMatch?.[1].split(',') ?? [])
        .map((id) => this.gamesById.get(Number(id)))
        .filter(Boolean)

    response.writeHead(200, { 'Content-Type': 'application/json' })
    response.end(JSON.stringify(results.map((game) => ({
      id: game!.id,
      name: game!.name,
      cover: { id: 1, image_id: game!.imageId },
      ...(game!.type && { game_type: { type: game!.type } }),
      ...(game!.year && {
        first_release_date: Date.UTC(game!.year, 5, 1) / 1000,
      }),
      ...(game!.platforms && { platforms: game!.platforms }),
      ...(game!.summary && { summary: game!.summary }),
      ...(game!.genres && {
        genres: game!.genres.map((name, index) => ({ id: index + 1, name })),
      }),
    }))))
  }

  private handleTimesToBeat(
    request: IncomingMessage,
    body: string,
    response: ServerResponse
  ): void {
    if (request.headers.authorization !== 'Bearer test-token') {
      response.writeHead(401).end()

      return
    }

    const ids = /where game_id = \(?([\d,]+)\)?;/.exec(body)?.[1].split(',') ?? []
    const rows = ids
      .map((id) => this.gamesById.get(Number(id)))
      .filter((game) => game?.hoursToBeat)
      .map((game) => ({
        id: game!.id,
        game_id: game!.id,
        normally: game!.hoursToBeat! * 3600,
        count: 5,
      }))

    response.writeHead(200, { 'Content-Type': 'application/json' })
    response.end(JSON.stringify(rows))
  }

  private handleImage(path: string, response: ServerResponse): void {
    const imageId = path.split('/').pop()!.replace('.jpg', '')

    if (this.failingImageIds.has(imageId)) {
      response.writeHead(500).end()

      return
    }

    response.writeHead(200, { 'Content-Type': 'image/jpeg' })
    response.end(Buffer.from(`JPEG:${imageId}`))
  }
}
