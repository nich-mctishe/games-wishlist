export function isTestFile(fileName: string): boolean {
  return /\.test\.[cm]?[jt]sx?$/.test(fileName)
}
