// Captures pleine page (téléphone et ordinateur) pour comparer avant/après.
// Usage : node scripts/captures.mjs <baseUrl> <dossier> <chemin...>
import { chromium } from "playwright"
import { mkdir } from "node:fs/promises"
import path from "node:path"

const [baseUrl, outDir, ...paths] = process.argv.slice(2)
if (!baseUrl || !outDir || paths.length === 0) {
  console.error("Usage : node scripts/captures.mjs <baseUrl> <dossier> <chemin...>")
  process.exit(1)
}

const VIEWPORTS = [
  { name: "telephone", width: 390, height: 844, isMobile: true, deviceScaleFactor: 1 },
  { name: "ordinateur", width: 1440, height: 900, isMobile: false, deviceScaleFactor: 1 },
]

await mkdir(outDir, { recursive: true })
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined })
try {
  for (const viewport of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      isMobile: viewport.isMobile,
      deviceScaleFactor: viewport.deviceScaleFactor,
      reducedMotion: "reduce",
      colorScheme: "dark",
    })
    const page = await context.newPage()
    for (const route of paths) {
      await page.goto(new URL(route, baseUrl).href, { waitUntil: "networkidle" })
      // Fait défiler la page pour déclencher images différées et apparitions.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y)
          await new Promise((resolve) => setTimeout(resolve, 120))
        }
        window.scrollTo(0, 0)
      })
      await page.waitForTimeout(400)
      const slug = route === "/" ? "accueil" : route.replace(/^\//, "").replace(/[^a-z0-9]+/gi, "-")
      await page.screenshot({
        path: path.join(outDir, `${slug}-${viewport.name}.jpg`),
        fullPage: true,
        type: "jpeg",
        quality: 60,
      })
    }
    await context.close()
  }
} finally {
  await browser.close()
}
