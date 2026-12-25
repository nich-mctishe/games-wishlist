import { Then, When } from '@cucumber/cucumber'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { parse } from 'yaml'
import { runCommand } from '../support/run-command'
import type { PipelineWorld } from '../support/world'

const checkAvailability = async (
  world: PipelineWorld,
  argumentList: string[]
) => {
  world.result = await runCommand(
    'sync-console-availability.ts',
    argumentList,
    world.projectDirectory,
    world.environment
  )
}

When('I check console availability', async function (this: PipelineWorld) {
  await checkAvailability(this, [])
})

When(
  'I check console availability with {string}',
  async function (this: PipelineWorld, argumentText: string) {
    await checkAvailability(this, argumentText.split(' '))
  }
)

Then(
  'the wishlist lists {string} on exactly {string}',
  async function (this: PipelineWorld, slug: string, consoles: string) {
    const wishlist = parse(
      await readFile(this.absolutePath('config/wishlist.yaml'), 'utf8')
    )
    const game = wishlist.games.find(
      (candidate: { slug: string }) => candidate.slug === slug
    )

    assert.equal(game.consoles.join(','), consoles)
  }
)
