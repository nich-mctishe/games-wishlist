import { Then, When } from '@cucumber/cucumber'
import assert from 'node:assert/strict'
import { runCommand } from '../support/run-command'
import type { PipelineWorld } from '../support/world'

const searchCoverArt = async (world: PipelineWorld, argumentList: string[]) => {
  world.result = await runCommand(
    'search-cover-art.ts',
    argumentList,
    world.projectDirectory,
    world.environment
  )
}

When(
  'I search IGDB for {string}',
  async function (this: PipelineWorld, name: string) {
    await searchCoverArt(this, [name])
  }
)

When('I search IGDB without giving a name', async function (this: PipelineWorld) {
  await searchCoverArt(this, [])
})

Then(
  'the output lists {string} before {string}',
  function (this: PipelineWorld, first: string, second: string) {
    const output = this.result?.output ?? ''

    const firstPosition = output.indexOf(first)

    assert.ok(
      firstPosition !== -1 && firstPosition < output.indexOf(second),
      `expected "${first}" before "${second}" in:\n${output}`
    )
  }
)
