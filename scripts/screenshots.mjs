// Full-page screenshots + overflow check. Usage: npm run build && npm run preview, then
// node scripts/screenshots.mjs [baseUrl]
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const base = process.argv[2] ?? 'http://localhost:4173'
const widths = [390, 768, 1024, 1440]
const pages = { home: '/', profiles: '/profiles', category: '/categories', areas: '/areas', faq: '/faq', booking: '/booking', profile: '/profiles/jessie-williams', guide: '/guide', legal: '/legal/privacy' }
mkdirSync('screenshots', { recursive: true })
const browser = await chromium.launch()
const issues = []
for (const w of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } })
  for (const [name, path] of Object.entries(pages)) {
    await page.goto(base + path, { waitUntil: 'networkidle' })
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 40)) } scrollTo(0, 0) })
    await page.waitForTimeout(400)
    const o = await page.evaluate((w) => ({ sw: document.documentElement.scrollWidth,
      off: [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > w + 1 }).slice(0, 3).map(e => e.tagName + '.' + String(e.className).slice(0, 50)) }), w)
    if (o.sw > w || o.off.length) issues.push(`${name}@${w}: scrollWidth ${o.sw} ${o.off.join(' | ')}`)
    await page.screenshot({ path: `screenshots/${name}-${w}.png`, fullPage: true })
  }
  await page.close()
}
await browser.close()
console.log(issues.length ? 'ISSUES:\n' + issues.join('\n') : 'No overflow at any width.')
