// Generates neutral, non-photographic SVG placeholders (studio-style figure studies).
// Replace any file in public/images with a real photograph and update the JSON path.
// Run: npm run images
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..', 'public', 'images')
const rand = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32) }

// backdrop [top, bottom], clothing, skin
const backdrops = [['#e9e4dc', '#cfc6b8'], ['#dfe6ea', '#b9c6ce'], ['#e3e8df', '#c3cdbb'], ['#ece3e0', '#d2c1bb'], ['#e6e3ee', '#c7c2d6'], ['#f0ebe1', '#d9cdb7']]
const clothes = ['#2f3e4e', '#7a4b3a', '#3f5a4c', '#5a5560', '#9c7b55', '#1f2933', '#6b3f52', '#40617a']
const skin = ['#e8c3a5', '#c99a78', '#a8714f', '#7c5139', '#f0d2bb', '#d2a685']
const hair = ['#2b1d16', '#4a3022', '#1a1a1a', '#7a5a3a', '#b08b5a', '#3a2a24']

function person(r, cx, base, scale, t) {
  const s = t?.s ?? skin[Math.floor(r() * skin.length)], c = t?.c ?? clothes[Math.floor(r() * clothes.length)], hc = t?.hc ?? hair[Math.floor(r() * hair.length)]
  const hr = 62 * scale, hy = base - 330 * scale, sh = 190 * scale, longHair = t?.long ?? r() > 0.5
  return `<g>
    ${longHair ? `<path d="M${cx - hr * 1.05} ${hy} q0 ${-hr * 1.3} ${hr * 1.05} ${-hr * 1.3} q${hr * 1.05} 0 ${hr * 1.05} ${hr * 1.3} v${hr * 2.1} h${-hr * 2.1}z" fill="${hc}"/>` : ''}
    <rect x="${cx - hr * 0.42}" y="${hy + hr * 0.6}" width="${hr * 0.84}" height="${hr * 1.1}" fill="${s}"/>
    <path d="M${cx - sh} ${base + 400} C${cx - sh} ${hy + hr * 2.4} ${cx - sh * 0.7} ${hy + hr * 1.6} ${cx - hr * 0.5} ${hy + hr * 1.5}
      Q${cx} ${hy + hr * 2.1} ${cx + hr * 0.5} ${hy + hr * 1.5} C${cx + sh * 0.7} ${hy + hr * 1.6} ${cx + sh} ${hy + hr * 2.4} ${cx + sh} ${base + 400}Z" fill="${c}"/>
    <ellipse cx="${cx}" cy="${hy}" rx="${hr * 0.82}" ry="${hr}" fill="${s}"/>
    <path d="M${cx - hr * 0.86} ${hy - hr * 0.1} q0 ${-hr * 1.05} ${hr * 0.86} ${-hr * 1.05} q${hr * 0.86} 0 ${hr * 0.86} ${hr * 1.05} q${-hr * 0.5} ${-hr * 0.55} ${-hr * 1.72} 0z" fill="${hc}"/>
  </g>`
}

function scene(w, h, seed, count = 1, traits, zoom = 1) {
  const r = rand(seed)
  const [t, b] = backdrops[seed % backdrops.length]
  const people = []
  for (let i = 0; i < count; i++) {
    const cx = count === 1 ? w * (0.42 + r() * 0.16) : (w / (count + 1)) * (i + 1) + (r() - 0.5) * w * 0.05
    const scale = count === 1 ? Math.min(w, h * 0.8) / 520 : Math.min(w / count, h) / (count > 3 ? 760 : 560)
    people.push(person(r, cx, h * (count === 1 ? 0.78 : 0.82) + (zoom - 1) * h * 0.25, scale * zoom, traits))
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs>
    <linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t}"/><stop offset="1" stop-color="${b}"/></linearGradient>
    <radialGradient id="l" cx="${30 + r() * 40}%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#b)"/><rect width="100%" height="100%" fill="url(#l)"/>
  ${people.join('')}
</svg>`
}

const write = (rel, svg) => { const p = join(root, rel); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, svg) }

const profiles = JSON.parse(readFileSync(join(here, '..', 'src', 'data', 'profiles.json'), 'utf8'))
let seed = 101
for (const [k, p] of profiles.entries()) {
  const r = rand(seed * 7)
  const t = { s: skin[(k * 5) % skin.length], c: clothes[(k * 3) % clothes.length], hc: hair[(k * 7 + 1) % hair.length], long: k % 2 === 0 || r() > 0.8 }
  write(`profiles/${p.slug}/cover.svg`, scene(800, 1000, seed++, 1, t))
  const zooms = [1.35, 0.85, 1.15, 1]
  for (let i = 1; i <= 4; i++) write(`profiles/${p.slug}/${i}.svg`, scene(800, i % 2 ? 1000 : 800, seed++, 1, { ...t, c: i === 2 ? clothes[(clothes.indexOf(t.c) + 3) % clothes.length] : t.c }, zooms[i - 1]))
}
const categories = JSON.parse(readFileSync(join(here, '..', 'src', 'data', 'categories.json'), 'utf8'))
categories.forEach((c, i) => write(`categories/${c.slug}.svg`, scene(800, 600, 300 + i, 2)))
write('site/hero.svg', scene(1920, 900, 7, 4))
write('site/about.svg', scene(1000, 750, 9, 3))
write('site/standards.svg', scene(1000, 750, 12, 2))
write('site/og.svg', scene(1200, 630, 3, 3))
const g = [[800, 1000], [800, 600], [800, 800], [800, 1000], [800, 600], [800, 1000], [800, 800], [800, 600]]
g.forEach(([w, h], i) => write(`gallery/${String(i + 1).padStart(2, '0')}.svg`, scene(w, h, 500 + i, w > h ? 2 : 1)))
console.log('Placeholders written to public/images')
