import type { Options as PrettyCodeOptions } from "rehype-pretty-code"

type Palette = {
  name: string
  type: "light" | "dark"
  text: string
  keyword: string
  string: string
  number: string
  comment: string
  error: string
}

function terminalTheme(palette: Palette) {
  return {
    name: palette.name,
    type: palette.type,
    colors: { "editor.foreground": palette.text },
    settings: [
      { settings: { foreground: palette.text } },
      {
        scope: ["comment", "punctuation.definition.comment"],
        settings: { foreground: palette.comment, fontStyle: "italic" },
      },
      {
        scope: [
          "keyword",
          "storage",
          "entity.name.tag",
          "entity.name.function",
          "support.function",
          "entity.name.type",
          "support.type",
          "entity.other.attribute-name",
          "support.type.property-name",
        ],
        settings: { foreground: palette.keyword },
      },
      {
        scope: ["string", "markup.inline.raw", "entity.name.import"],
        settings: { foreground: palette.string },
      },
      {
        scope: ["constant", "variable.language", "support.constant"],
        settings: { foreground: palette.number },
      },
      {
        scope: ["invalid", "markup.deleted"],
        settings: { foreground: palette.error },
      },
    ],
  }
}

export const codeTheme = {
  light: terminalTheme({
    name: "terminal-notes-light",
    type: "light",
    text: "#0c140c",
    keyword: "#036819",
    string: "#864e18",
    number: "#2266a4",
    comment: "#4f584f",
    error: "#df2321",
  }),
  dark: terminalTheme({
    name: "terminal-notes-dark",
    type: "dark",
    text: "#e5e5dc",
    keyword: "#7ed53f",
    string: "#e4b572",
    number: "#81bfeb",
    comment: "#909488",
    error: "#fd736d",
  }),
}

export const prettyCodeOptions: PrettyCodeOptions = {
  theme: codeTheme,
  keepBackground: false,
  defaultLang: { block: "plaintext" },
}
