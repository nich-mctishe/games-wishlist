export const validWishlistYaml = [
  'consoles:',
  '  - { name: Mac, slug: mac, owned: true }',
  '  - { name: PlayStation 5, slug: ps5, owned: false }',
  'games:',
  '  - { name: Stray, slug: stray, consoles: [ps5, mac], owned: false,',
  '      played: false }',
  '  - { name: Alien, slug: alien, consoles: [mac], owned: true,',
  '      ownedOn: [mac], played: false }',
].join('\n')
