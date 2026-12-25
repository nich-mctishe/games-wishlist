export type TextFileReader = (filePath: string) => Promise<string>

export type OptionalTextFileReader =
  (filePath: string) => Promise<string | undefined>
