import type { Options as PrettyCodeOptions } from "rehype-pretty-code"

export const codeTheme = {
  light: "github-light",
  dark: "github-dark",
} as const

export const prettyCodeOptions: PrettyCodeOptions = {
  theme: codeTheme,
  keepBackground: true,
}
