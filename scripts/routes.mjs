// Runs after `vite build`. See src/routes.ts for why.
import { mkdirSync, copyFileSync, readFileSync } from 'node:fs'

const src = readFileSync(new URL('../src/routes.ts', import.meta.url), 'utf8')
const paths = [...src.matchAll(/'(\/[a-z0-9-]+)'/g)].map((m) => m[1])
for (const p of new Set(paths)) {
  mkdirSync(`dist${p}`, { recursive: true })
  copyFileSync('dist/index.html', `dist${p}/index.html`)
}
console.log(`routes: index.html kopierad till ${new Set(paths).size} adresser`)
