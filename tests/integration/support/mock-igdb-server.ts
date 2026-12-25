import { createServer } from 'node:http'
import type { IncomingMessage, Server, ServerResponse } from 'node:http'
import type { AddressInfo } from 'node:net'

export type CatalogueGame = {
  id: number
  name: string
  imageId: string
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
    const idMatch = /where id = (\d+);/.exec(body)
    const results = searchMatch
      ? this.searches.get(searchMatch[1]) ?? []
      : [this.gamesById.get(Number(idMatch?.[1]))].filter(Boolean)

    response.writeHead(200, { 'Content-Type': 'application/json' })
    response.end(JSON.stringify(results.map((game) => ({
      id: game!.id,
      name: game!.name,
      cover: { id: 1, image_id: game!.imageId },
    }))))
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
