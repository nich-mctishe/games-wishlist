import { After, Before, World, setWorldConstructor } from '@cucumber/cucumber'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { CLIENT_SECRET, MockIgdbServer } from './mock-igdb-server'
import type { CommandResult } from './run-command'

export class PipelineWorld extends World {
  projectDirectory = ''
  server = new MockIgdbServer()
  environment: Record<string, string> = {}
  result: CommandResult | undefined
  games: string[] = []

  absolutePath(relativePath: string): string {
    return path.join(this.projectDirectory, relativePath)
  }
}

setWorldConstructor(PipelineWorld)

Before(async function (this: PipelineWorld) {
  this.projectDirectory = await mkdtemp(
    path.join(tmpdir(), 'games-wishlist-pipeline-')
  )
  await this.server.start()
  this.environment = {
    IGDB_CLIENT_ID: 'test-client',
    IGDB_CLIENT_SECRET: CLIENT_SECRET,
    IGDB_TOKEN_URL: `${this.server.baseUrl}/token`,
    IGDB_API_URL: `${this.server.baseUrl}/api`,
    IGDB_IMAGE_BASE_URL: `${this.server.baseUrl}/images`,
    IGDB_REQUEST_DELAY_MILLISECONDS: '0',
  }
})

After(async function (this: PipelineWorld) {
  await this.server.stop()
  await rm(this.projectDirectory, { recursive: true, force: true })
})
