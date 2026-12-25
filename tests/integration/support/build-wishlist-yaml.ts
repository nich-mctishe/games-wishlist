export function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function buildWishlistYaml(gameNames: string[]): string {
  return [
    'consoles:',
    '  - { name: PlayStation 5, slug: ps5, owned: false, igdbPlatformIds: [167] }',
    '  - { name: PC, slug: pc, owned: false, igdbPlatformIds: [6] }',
    'games:',
    ...gameNames.map((name) =>
      `  - { name: "${name}", slug: ${slugify(name)}, consoles: [ps5], ` +
      'owned: false, played: false }'
    ),
  ].join('\n')
}
