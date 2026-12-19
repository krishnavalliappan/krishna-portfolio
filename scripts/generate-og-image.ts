import { readFileSync } from "node:fs"
import { createRequire } from "node:module"

import { chromium } from "@playwright/test"

import { site } from "../src/content/site"

const require = createRequire(import.meta.url)
const font = (path: string) =>
  `data:font/woff2;base64,${readFileSync(require.resolve(path)).toString("base64")}`

const sans = font(
  "@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2"
)
const mono400 = font(
  "@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2"
)
const mono500 = font(
  "@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2"
)

const html = `<!doctype html><html><head><style>
@font-face{font-family:Plex Sans;src:url(${sans}) format("woff2");font-weight:100 700}
@font-face{font-family:Plex Mono;src:url(${mono400}) format("woff2");font-weight:400}
@font-face{font-family:Plex Mono;src:url(${mono500}) format("woff2");font-weight:500}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;padding:48px 56px 56px 48px;background:oklch(0.12 0.014 155);color:oklch(0.92 0.012 105);font-family:Plex Sans;-webkit-font-smoothing:antialiased}
.card{height:100%;display:flex;flex-direction:column;border:1px solid oklch(0.31 0.025 150);background:oklch(0.155 0.016 155);box-shadow:8px 8px 0 oklch(0.31 0.025 150)}
.bar{display:flex;justify-content:space-between;align-items:center;height:56px;padding:0 32px;border-bottom:1px solid oklch(0.31 0.025 150);background:oklch(0.18 0.017 155);font:400 20px/1 Plex Mono;color:oklch(0.66 0.018 120)}
.bar b{font-weight:500;color:oklch(0.92 0.012 105)}.g{color:oklch(0.79 0.2 135)}
.k{font:500 16px/1 Plex Mono;letter-spacing:.14em;text-transform:uppercase}
.body{flex:1;display:flex;flex-direction:column;padding:56px 56px 48px}
h1{margin-top:28px;font-size:76px;line-height:1.05;font-weight:600;letter-spacing:-.035em}
p{margin-top:24px;max-width:30ch;font-size:30px;line-height:1.4;color:oklch(0.66 0.018 120)}
.prompt{margin-top:auto;font:400 22px/1 Plex Mono;color:oklch(0.66 0.018 120);display:flex;align-items:center;gap:12px}
.cursor{display:inline-block;width:12px;height:26px;background:oklch(0.79 0.2 135)}
</style></head><body><div class="card">
<div class="bar"><span><span class="g">~/</span><b>${site.shortName}</b></span><span class="k g">${site.location}</span></div>
<div class="body"><div class="k" style="color:oklch(0.66 0.018 120)"><span class="g">├</span>&nbsp; Work&nbsp;&nbsp; <span class="g">├</span>&nbsp; Projects&nbsp;&nbsp; <span class="g">└</span>&nbsp; Writing</div>
<h1>${site.name}</h1>
<p>Full-stack engineer. AI workflows, APIs, data systems and interfaces.</p>
<div class="prompt"><span class="g">$</span><span>cd ~/writing</span><span class="cursor"></span></div></div>
</div></body></html>`

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
})
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html)
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: "public/og.png" })
await browser.close()
console.log("Wrote public/og.png")
