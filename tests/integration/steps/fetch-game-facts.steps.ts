import { Given, Then, When } from '@cucumber/cucumber'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { runCommand } from '../support/run-command'
import type { PipelineWorld } from '../support/world'

const fetchGameFacts = async (world: PipelineWorld) => {
  world.result = await runCommand(
    'fetch-game-facts.ts',
    [],
    world.projectDirectory,
    world.environment
  )
}

const readSavedFacts = async (world: PipelineWorld) =>
  JSON.parse(
    await readFile(world.absolutePath('config/game-facts.json'), 'utf8')
  )

Given(
  'the game facts have already been fetched',
  async function (this: PipelineWorld) {
    await fetchGameFacts(this)
    assert.equal(this.result?.exitCode, 0, this.result?.output)
    this.server.clearRequests()
  }
)

When('I fetch game facts', async function (this: PipelineWorld) {
  await fetchGameFacts(this)
})

Then(
  'IGDB was asked about game facts',
  function (this: PipelineWorld) {
    assert.ok(
      this.server.requests.some(({ path }) =>
        path === '/api/game_time_to_beats'),
      'Expected a request for times to beat'
    )
  }
)

Then(
  'the saved summary for {string} is {string}',
  async function (this: PipelineWorld, slug: string, summary: string) {
    assert.equal((await readSavedFacts(this))[slug].summary, summary)
  }
)

Then(
  'the saved genres for {string} are {string}',
  async function (this: PipelineWorld, slug: string, genres: string) {
    assert.equal((await readSavedFacts(this))[slug].genres.join(','), genres)
  }
)

Then(
  'the saved normal pace for {string} is {int} hours',
  async function (this: PipelineWorld, slug: string, hours: number) {
    assert.equal(
      (await readSavedFacts(this))[slug].timeToBeat.normalPaceHours,
      hours
    )
  }
)
