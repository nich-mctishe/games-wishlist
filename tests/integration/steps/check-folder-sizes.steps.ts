import { Given, When } from '@cucumber/cucumber'
import { mkdir, writeFile } from 'node:fs/promises'
import { repositoryRoot, runCommand } from '../support/run-command'
import type { PipelineWorld } from '../support/world'

async function writeFiles(
  world: PipelineWorld,
  folder: string,
  count: number,
  suffix: string
): Promise<void> {
  await mkdir(world.absolutePath(folder), { recursive: true })
  await Promise.all(Array.from({ length: count }, (_, index) =>
    writeFile(world.absolutePath(`${folder}/file-${index}${suffix}`), '')
  ))
}

Given(
  'a project folder {string} holding {int} source files',
  async function (this: PipelineWorld, folder: string, count: number) {
    await writeFiles(this, folder, count, '.ts')
  }
)

Given(
  'a project folder {string} holding {int} source files and {int} test files',
  async function (
    this: PipelineWorld,
    folder: string,
    sourceCount: number,
    testCount: number
  ) {
    await writeFiles(this, folder, sourceCount, '.ts')
    await writeFiles(this, folder, testCount, '.test.ts')
  }
)

When('I check the folder sizes', async function (this: PipelineWorld) {
  this.result = await runCommand(
    'check-folder-sizes.ts',
    [],
    this.projectDirectory,
    {}
  )
})

When(
  'I check the folder sizes of this repository',
  async function (this: PipelineWorld) {
    this.result = await runCommand(
      'check-folder-sizes.ts',
      [],
      repositoryRoot,
      {}
    )
  }
)
