// Génère public/og-image.jpg (1200 x 630), l'image affichée quand le site est partagé.
// Usage : PW_CHANNEL=chrome node scripts/og-image.mjs
import { chromium } from "playwright"

const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;700&family=Syne:wght@800&display=swap">
<style>
  body{margin:0;width:1200px;height:630px;background:#0D0D0D;color:#E8E8E8;font-family:"DM Sans",sans-serif;display:flex;flex-direction:column;justify-content:space-between;padding:72px 80px;box-sizing:border-box;background-image:radial-gradient(ellipse 80% 70% at 85% 0%,rgba(171,25,245,.35),transparent 70%)}
  .brand{font:800 34px Syne,sans-serif;letter-spacing:-.01em}.brand i{color:#C45CF8;font-style:normal}
  h1{font:800 76px/1.05 Syne,sans-serif;letter-spacing:-.02em;margin:0;max-width:980px}
  h1 span{background:linear-gradient(135deg,#C45CF8,#F84D63);-webkit-background-clip:text;color:transparent}
  p{font-size:34px;font-weight:700;margin:0}.sub{font-size:26px;font-weight:500;color:#C0C0C0;margin-top:10px}
  .bar{height:6px;width:220px;background:linear-gradient(135deg,#AB19F5,#F51934);border-radius:99px;margin-bottom:28px}
</style></head><body>
<div class="brand">Nowakowski Web<i>.</i></div>
<h1>Sites web pour artisans en Moselle, <span>prêts avant d'être vendus.</span></h1>
<div><div class="bar"></div><p>290 € de mise en ligne, puis 29 € par mois</p><p class="sub">Stiring-Wendel · Forbach · Moselle-Est</p></div>
</body></html>`

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  await page.setContent(html, { waitUntil: "networkidle" })
  await page.screenshot({ path: "public/og-image.jpg", type: "jpeg", quality: 85 })
} finally {
  await browser.close()
}
