export type CommandLineArguments = {
  refreshSlugs: string[]
}

export function parseCommandLineArguments(
  argumentList: string[]
): CommandLineArguments {
  const refreshSlugs: string[] = []

  for (let position = 0; position < argumentList.length; position++) {
    const argument = argumentList[position]
    let value: string

    if (argument.startsWith('--refresh=')) {
      value = argument.slice('--refresh='.length)
    } else if (argument === '--refresh') {
      value = argumentList[++position] ?? ''
    } else {
      throw new Error(`Unknown argument: ${argument}`)
    }

    if (value === '') {
      throw new Error('--refresh needs one or more game slugs')
    }

    refreshSlugs.push(...value.split(',').filter(Boolean))
  }

  return { refreshSlugs }
}
