import { Then } from '@cucumber/cucumber'
import assert from 'node:assert/strict'
import type { PipelineWorld } from '../support/world'

Then('the command succeeds', function (this: PipelineWorld) {
  assert.equal(
    this.result?.exitCode,
    0,
    `expected exit code 0, got ${this.result?.exitCode}\n${this.result?.output}`
  )
})

Then('the command fails', function (this: PipelineWorld) {
  assert.notEqual(
    this.result?.exitCode,
    0,
    `expected a failure, but it succeeded\n${this.result?.output}`
  )
})

Then(
  'the output mentions {string}',
  function (this: PipelineWorld, expectedText: string) {
    assert.ok(
      this.result?.output.includes(expectedText),
      `expected the output to mention "${expectedText}", got:\n` +
      this.result?.output
    )
  }
)
