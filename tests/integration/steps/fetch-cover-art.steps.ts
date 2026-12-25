import { Given, Then, When } from '@cucumber/cucumber'
import type { DataTable } from '@cucumber/cucumber'
import assert from 'node:assert/strict'
import { readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { CLIENT_SECRET } from '../support/mock-igdb-server'
import { runCommand } from '../support/run-command'
import type { PipelineWorld } from '../support/world'

const readArtFolder = (world: PipelineWorld) =>
  readdir(world.absolutePath('public/art')).catch(() => [] as string[])

const readManifest = async (world: PipelineWorld) =>
  JSON.parse(await readFile(world.absolutePath('config/art-manifest.json'), 'utf8'))

const fetchCoverArt = async (world: PipelineWorld, argumentList: string[]) => {
  world.result = await runCommand(
    'fetch-cover-art.ts',
    argumentList,
    world.projectDirectory,
    world.environment
  )
}

const searchedNames = (world: PipelineWorld): string[] =>
  world.server.requests
    .filter(({ path }) => path === '/api/games')
    .flatMap(({ body }) => /search "([^"]*)"/.exec(body)?.[1] ?? [])

Given(
  'IGDB knows these games:',
  function (this: PipelineWorld, table: DataTable) {
    for (const row of table.hashes()) {
      const { name, id, image, platforms, summary, genres, hours } = row

      this.server.addGame({
        id: Number(id),
        name,
        imageId: image,
        platforms: platforms ? platforms.split(',').map(Number) : undefined,
        summary: summary || undefined,
        genres: genres ? genres.split(',') : undefined,
        hoursToBeat: hours ? Number(hours) : undefined,
      })
    }
  }
)

Given(
  'IGDB knows game id {int} named {string} with image {string}',
  function (this: PipelineWorld, id: number, name: string, imageId: string) {
    this.server.addGame({ id, name, imageId })
  }
)

Given(
  'a search for {string} on IGDB only finds {string} with id {int} and image {string}',
  function (
    this: PipelineWorld,
    searchedName: string,
    foundName: string,
    id: number,
    imageId: string
  ) {
    this.server.addSearchResult(searchedName, { id, name: foundName, imageId })
  }
)

Given(
  'a search for {string} on IGDB returns, in this order:',
  function (this: PipelineWorld, searchedName: string, table: DataTable) {
    for (const row of table.hashes()) {
      this.server.addSearchResult(searchedName, {
        id: Number(row.id),
        name: row.name,
        imageId: row.image,
        type: row.type || undefined,
        year: row.year ? Number(row.year) : undefined,
        platforms: row.platforms
          ? row.platforms.split(',').map(Number)
          : undefined,
      })
    }
  }
)

Given(
  'the overrides file maps {string} to {int}',
  async function (this: PipelineWorld, slug: string, id: number) {
    await writeFile(
      this.absolutePath('config/igdb-overrides.yaml'),
      `${slug}: ${id}\n`
    )
  }
)

Given(
  'the image host fails for image {string}',
  function (this: PipelineWorld, imageId: string) {
    this.server.failImage(imageId)
  }
)

Given('no IGDB credentials are configured', function (this: PipelineWorld) {
  delete this.environment.IGDB_CLIENT_ID
  delete this.environment.IGDB_CLIENT_SECRET
})

Given('IGDB rejects the credentials', function (this: PipelineWorld) {
  this.server.rejectCredentials = true
})

Given(
  'the credentials are in the project\'s .env.local file instead of the environment',
  async function (this: PipelineWorld) {
    const { IGDB_CLIENT_ID, IGDB_CLIENT_SECRET, ...rest } = this.environment

    await writeFile(
      this.absolutePath('.env.local'),
      `IGDB_CLIENT_ID=${IGDB_CLIENT_ID}\nIGDB_CLIENT_SECRET=${IGDB_CLIENT_SECRET}\n`
    )
    this.environment = rest
  }
)

Given('the cover art has already been fetched', async function (this: PipelineWorld) {
  await fetchCoverArt(this, [])
  assert.equal(this.result?.exitCode, 0, this.result?.output)
  this.server.clearRequests()
})

Given(
  'the image {string} has been deleted',
  async function (this: PipelineWorld, fileName: string) {
    await rm(this.absolutePath(`public/art/${fileName}`))
  }
)

When('I fetch the cover art', async function (this: PipelineWorld) {
  await fetchCoverArt(this, [])
})

When(
  'I fetch the cover art with {string}',
  async function (this: PipelineWorld, argumentText: string) {
    await fetchCoverArt(this, argumentText.split(' '))
  }
)

Then(
  'the art folder contains {string} and {string}',
  async function (this: PipelineWorld, first: string, second: string) {
    const names = await readArtFolder(this)

    assert.ok(names.includes(first), `${first} missing from ${names}`)
    assert.ok(names.includes(second), `${second} missing from ${names}`)
  }
)

Then(
  'the art folder contains {string}',
  async function (this: PipelineWorld, fileName: string) {
    assert.ok((await readArtFolder(this)).includes(fileName))
  }
)

Then(
  'the art folder does not contain {string}',
  async function (this: PipelineWorld, fileName: string) {
    assert.ok(!(await readArtFolder(this)).includes(fileName))
  }
)

Then(
  'the image {string} is the cover with image id {string}',
  async function (this: PipelineWorld, fileName: string, imageId: string) {
    const content = await readFile(this.absolutePath(`public/art/${fileName}`), 'utf8')

    assert.equal(content, `JPEG:${imageId}`)
  }
)

Then(
  'the art manifest records {string} as an {string} match',
  async function (this: PipelineWorld, slug: string, matchKind: string) {
    assert.equal((await readManifest(this))[slug]?.matchKind, matchKind)
  }
)

Then(
  'the art manifest records {string} as a {string} match',
  async function (this: PipelineWorld, slug: string, matchKind: string) {
    assert.equal((await readManifest(this))[slug]?.matchKind, matchKind)
  }
)

Then(
  'the art manifest records {string} as IGDB game {int}',
  async function (this: PipelineWorld, slug: string, id: number) {
    assert.equal((await readManifest(this))[slug]?.igdbId, id)
  }
)

Then(
  'the art manifest has no entry for {string}',
  async function (this: PipelineWorld, slug: string) {
    assert.equal((await readManifest(this))[slug], undefined)
  }
)

Then('IGDB received no requests', function (this: PipelineWorld) {
  assert.deepEqual(this.server.requests, [])
})

Then('IGDB was not searched for any game', function (this: PipelineWorld) {
  assert.deepEqual(searchedNames(this), [])
})

Then(
  'IGDB was searched for exactly {string}',
  function (this: PipelineWorld, name: string) {
    assert.deepEqual(searchedNames(this), [name])
  }
)

Then(
  'IGDB was not searched for {string}',
  function (this: PipelineWorld, name: string) {
    assert.ok(!searchedNames(this).includes(name))
  }
)

Then('the output never contains the client secret', function (this: PipelineWorld) {
  assert.ok(!this.result?.output.includes(CLIENT_SECRET))
})
