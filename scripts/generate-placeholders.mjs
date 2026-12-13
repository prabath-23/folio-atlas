// Generates tasteful, non-photographic SVG placeholders (abstract figure studies).
// Replace any file in public/images with a real photograph of the same name, or
// point the JSON data at a new file. Run: npm run images
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images')

function rand(seed) {
  let s = seed >>> 0
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32)
}

const palettes = [
  ['#2a2420', '#6b5a4a', '#c9a66b'],
  ['#1c1c1e', '#4a4744', '#b8ab95'],
  ['#231d1a', '#7a6552', '#e0cba8'],
  ['#18181a', '#3d3a38', '#a39787'],
  ['#2b2622', '#8a7560', '#d9c4a0'],
  ['#141414', '#56504a', '#c4b49a']
]

function figure(w, h, seed, variant) {
  const r = rand(seed)
  const [bg, mid, light] = palettes[seed % palettes.length]
  const cx = w * (0.38 + r() * 0.24)
  const headR = w * (0.11 + r() * 0.03)
  const headY = h * (0.3 + r() * 0.08)
  const tilt = (r() - 0.5) * 14
  const sh = w * (0.34 + r() * 0.1)
  const lx = 20 + r() * 60
  const body =
    variant === 'landscape'
      ? ''
      : `<g transform="rotate(${tilt.toFixed(1)} ${cx} ${headY})" fill="url(#f${seed})">
      <ellipse cx="${cx}" cy="${headY}" rx="${headR * 0.86}" ry="${headR * 1.08}"/>
      <path d="M${cx - headR * 0.38} ${headY + headR * 0.9} L${cx - headR * 0.42} ${headY + headR * 1.7}
        C${cx - sh * 0.6} ${headY + headR * 2} ${cx - sh} ${headY + headR * 2.6} ${cx - sh * 1.05} ${h * 1.25}
        L${cx + sh * 1.05} ${h * 1.25} C${cx + sh} ${headY + headR * 2.6} ${cx + sh * 0.6} ${headY + headR * 2} ${cx + headR * 0.42} ${headY + headR * 1.7}
        L${cx + headR * 0.38} ${headY + headR * 0.9} Z"/>
    </g>`
  const arches =
    variant === 'landscape'
      ? Array.from({ length: 5 }, (_, i) => {
          const x = (w / 5) * i + w * 0.03
          return `<path d="M${x} ${h} V${h * 0.45} a${w * 0.07} ${w * 0.07} 0 0 1 ${w * 0.14} 0 V${h}" fill="url(#f${seed})" opacity="${0.5 + r() * 0.4}"/>`
        }).join('')
      : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs>
    <radialGradient id="l${seed}" cx="${lx}%" cy="18%" r="85%">
      <stop offset="0" stop-color="${mid}"/><stop offset="1" stop-color="${bg}"/>
    </radialGradient>
    <linearGradient id="f${seed}" x1="${lx > 50 ? 1 : 0}" y1="0" x2="${lx > 50 ? 0 : 1}" y2="1">
      <stop offset="0" stop-color="${light}" stop-opacity=".9"/><stop offset=".55" stop-color="${mid}"/><stop offset="1" stop-color="${bg}"/>
    </linearGradient>
    <filter id="g${seed}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .08 0"/></filter>
  </defs>
  <rect width="100%" height="100%" fill="url(#l${seed})"/>
  <rect x="${w * 0.06}" y="${h * 0.04}" width="${w * 0.88}" height="${h * 0.92}" fill="none" stroke="${light}" stroke-opacity=".12"/>
  ${arches}${body}
  <rect width="100%" height="100%" filter="url(#g${seed})"/>
</svg>`
}

function write(rel, svg) {
  const p = join(root, rel)
  mkdirSync(dirname(p), { recursive: true })
  writeFileSync(p, svg)
}

const slugs = ['elena-varga', 'amara-okafor', 'lucien-moreau', 'sofia-lindqvist', 'kenji-arata', 'isabel-reyes']
let seed = 11
for (const slug of slugs) {
  write(`profiles/${slug}/cover.svg`, figure(1200, 1500, seed++, 'portrait'))
  for (let i = 1; i <= 5; i++) write(`profiles/${slug}/${i}.svg`, figure(900, i % 3 === 0 ? 900 : 1125, seed++, 'portrait'))
}
write('site/hero.svg', figure(1200, 1500, 3, 'portrait'))
write('site/about.svg', figure(1000, 1250, 5, 'portrait'))
write('site/og.svg', figure(1200, 630, 7, 'landscape'))
const shapes = [[900, 1200], [900, 1125], [900, 1350], [1200, 900], [900, 1200], [900, 900], [900, 1350], [900, 1125], [1200, 900]]
shapes.forEach(([w, h], i) => write(`gallery/${String(i + 1).padStart(2, '0')}.svg`, figure(w, h, 40 + i, w > h ? 'landscape' : 'portrait')))
console.log('Placeholders written to public/images')
