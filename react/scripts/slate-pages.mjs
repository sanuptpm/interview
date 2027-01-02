// Runs after the Slate build (npm run build:slate). Slate has no rule that sends unknown
// URLs to index.html, so opening or refreshing /java-questions would give 404.
// This puts a copy of index.html in a folder for every page: dist/java-questions/index.html.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const dist = join(root, process.argv[2] || 'dist')
const app = readFileSync(join(root, 'src/App.jsx'), 'utf8')
const paths = ['index', ...[...app.matchAll(/^ {4}path: '\/([^']+)'/gm)].map((match) => match[1])]
if (paths.length < 10) throw new Error('Could not read the page list from src/App.jsx')

for (const path of paths) {
  mkdirSync(join(dist, path), { recursive: true })
  copyFileSync(join(dist, 'index.html'), join(dist, path, 'index.html'))
}
copyFileSync(join(dist, 'index.html'), join(dist, '404.html'))
console.log(`Slate: index.html copied for ${paths.length} pages`)
