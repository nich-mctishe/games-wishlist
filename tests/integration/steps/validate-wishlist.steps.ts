import { Given, When } from '@cucumber/cucumber'
import type { DataTable } from '@cucumber/cucumber'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { buildWishlistYaml } from '../support/build-wishlist-yaml'
import { repositoryRoot, runCommand } from '../support/run-command'
import type { PipelineWorld } from '../support/world'

async function writeProjectFile(
  world: PipelineWorld,
  relativePath: string,
  content: string
): Promise<void> {
  const filePath = world.absolutePath(relativePath)

  await mkdir(path.dirname(filePath), { recursive: true })
  await writeFile(filePath, content)
}

Given(
  'a project whose wishlist contains these games:',
  async function (this: PipelineWorld, table: DataTable) {
    this.games = table.hashes().map(({ name }) => name)
    await writeProjectFile(
      this,
      'config/wishlist.yaml',
      buildWishlistYaml(this.games)
    )
  }
)

Given(
  'the wishlist also contains {string}',
  async function (this: PipelineWorld, name: string) {
    this.games.push(name)
    await writeProjectFile(
      this,
      'config/wishlist.yaml',
      buildWishlistYaml(this.games)
    )
  }
)

Given(
  'a project whose wishlist repeats the slug {string}',
  async function (this: PipelineWorld, slug: string) {
    const game = `  - { name: Stray, slug: ${slug}, consoles: [ps5], ` +
      'owned: false, played: false }'

    await writeProjectFile(this, 'config/wishlist.yaml', [
      'consoles:',
      '  - { name: PlayStation 5, slug: ps5, owned: false }',
      'games:',
      game,
      game,
    ].join('\n'))
  }
)

Given(
  'a project whose wishlist has a game on the undefined console {string}',
  async function (this: PipelineWorld, consoleSlug: string) {
    await writeProjectFile(this, 'config/wishlist.yaml', [
      'consoles:',
      '  - { name: PlayStation 5, slug: ps5, owned: false }',
      'games:',
      `  - { name: Sonic, slug: sonic, consoles: [${consoleSlug}], ` +
      'owned: false, played: false }',
    ].join('\n'))
  }
)

Given(
  'a project whose wishlist misspells the field {string} as {string}',
  async function (this: PipelineWorld, field: string, misspelling: string) {
    await writeProjectFile(this, 'config/wishlist.yaml', [
      'consoles:',
      '  - { name: PlayStation 5, slug: ps5, owned: false }',
      'games:',
      '  - { name: Stray, slug: stray, consoles: [ps5], owned: false, ' +
      `${misspelling}: false }`,
    ].join('\n'))
  }
)

Given(
  'a project whose wishlist is not valid YAML',
  async function (this: PipelineWorld) {
    await writeProjectFile(this, 'config/wishlist.yaml', 'consoles: [broken')
  }
)

Given('a project with no wishlist file', function () {
  // Nothing to write: the temporary project directory starts empty.
})

Given(
  'the art manifest file contains {string}',
  async function (this: PipelineWorld, content: string) {
    await writeProjectFile(this, 'config/art-manifest.json', content)
  }
)

When('I validate the wishlist', async function (this: PipelineWorld) {
  this.result = await runCommand(
    'validate-wishlist.ts',
    [],
    this.projectDirectory,
    {}
  )
})

When(
  'I validate the wishlist of this repository',
  async function (this: PipelineWorld) {
    this.result = await runCommand(
      'validate-wishlist.ts',
      [],
      repositoryRoot,
      {}
    )
  }
)
