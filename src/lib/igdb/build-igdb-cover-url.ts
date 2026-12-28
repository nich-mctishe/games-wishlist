export function buildIgdbCoverUrl(
  imageId: string,
  imageBaseUrl: string
): string {
  return `${imageBaseUrl}/t_cover_big/${imageId}.jpg`
}
