export function buildIgdbIdQuery(id: number): string {
  return `fields name,cover.image_id; where id = ${id};`
}
