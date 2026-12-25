export function buildIgdbTimeToBeatsQuery(ids: number[]): string {
  return 'fields game_id,hastily,normally,completely,count; ' +
    `where game_id = (${ids.join(',')}); limit 500;`
}
