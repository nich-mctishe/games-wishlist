export function buildIgdbIdsQuery(ids: number[]): string {
  return 'fields name,summary,genres.name,cover.image_id,game_type.type,first_release_date,' +
    'platforms,ports.platforms,remasters.platforms; ' +
    `where id = (${ids.join(',')}); limit 500;`
}
